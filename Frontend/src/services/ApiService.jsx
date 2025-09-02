// For Vite proxy, use empty string or relative paths
const API_BASE_URL = '';

class ApiService {
  static getToken() {
    return localStorage.getItem('access_token');
  }

  static getRefreshToken() {
    return localStorage.getItem('refresh_token');
  }

  static setTokens(accessToken, refreshToken) {
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
  }

  static clearTokens() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const token = this.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      if (response.status === 401 && token) {
        // Token expired, try to refresh
        const refreshed = await this.refreshToken();
        if (refreshed) {
          // Retry original request
          config.headers.Authorization = `Bearer ${this.getToken()}`;
          return fetch(url, config);
        } else {
          // Refresh failed, redirect to login
          this.clearTokens();
          window.location.href = '/login';
          return;
        }
      }

      return response;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  static async refreshToken() {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) return false;

    try {
      const response = await fetch(`${API_BASE_URL}/v1/api/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh: refreshToken,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('access_token', data.access);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  // Auth endpoints
  static async register(userData) {
    const response = await this.request('/v1/api/register/', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response;
  }

  static async login(credentials) {
    const response = await this.request('/v1/api/login/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response;
  }

  // Posts endpoints
  static async getPosts() {
    const response = await this.request('/v1/api/posts/');
    return response;
  }

  static async createPost(postData) {
    const response = await this.request('/v1/api/posts/', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
    return response;
  }

  static async likePost(postId) {
    const response = await this.request(`/v1/api/like/${postId}/`, {
      method: 'POST',
    });
    return response;
  }

  static async commentPost(postId, content) {
    const response = await this.request(`/v1/api/comment/${postId}/`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
    return response;
  }

  // Users endpoints
  static async getAllUsers() {
    const response = await this.request('/v1/api/get_all_users/');
    return response;
  }

  static async followUser(userId) {
    const response = await this.request(`/v1/api/follow/${userId}/`, {
      method: 'POST',
    });
    return response;
  }
}

export default ApiService;