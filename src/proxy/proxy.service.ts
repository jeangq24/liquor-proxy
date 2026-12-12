import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import axios, { AxiosError, AxiosInstance } from 'axios';

@Injectable()
export class ProxyService {
  private readonly logger = new Logger(ProxyService.name);
  private catalogClient: AxiosInstance;
  private inventoryClient: AxiosInstance;
  private commerceClient: AxiosInstance;

  constructor() {
    const catalogUrl = process.env.CATALOG_SERVICE_URL || 'http://localhost:3002';
    const inventoryUrl = process.env.INVENTORY_SERVICE_URL || 'http://localhost:3000';
    const commerceUrl = process.env.COMMERCE_SERVICE_URL || 'http://localhost:3003';

    this.catalogClient = axios.create({
      baseURL: catalogUrl,
      timeout: 10000,
      headers: {
        'Authorization': `Bearer ${process.env.CATALOG_SERVICE_KEY}`,
        'X-Service': 'liquor-proxy',
      },
    });

    this.inventoryClient = axios.create({
      baseURL: inventoryUrl,
      timeout: 10000,
      headers: {
        'Authorization': `Bearer ${process.env.INVENTORY_SERVICE_KEY}`,
        'X-Service': 'liquor-proxy',
      },
    });

    this.commerceClient = axios.create({
      baseURL: commerceUrl,
      timeout: 10000,
      headers: {
        'Authorization': `Bearer ${process.env.COMMERCE_SERVICE_KEY}`,
        'X-Service': 'liquor-proxy',
      },
    });
  }

  async getProducts(query?: any) {
    try {
      const response = await this.catalogClient.get('/api/products', { params: query });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getProductById(id: string) {
    try {
      const response = await this.catalogClient.get(`/api/products/${id}`);
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getBrands(query?: any) {
    try {
      const response = await this.catalogClient.get('/admin/v1/brands', { 
        params: query,
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5', // Admin user ID
          'X-Actor-Permissions': 'catalog.brands.read',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getBrandById(id: string) {
    try {
      const response = await this.catalogClient.get(`/admin/v1/brands/${id}`, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5', // Admin user ID
          'X-Actor-Permissions': 'catalog.brands.read',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async createBrand(brandData: any) {
    try {
      const response = await this.catalogClient.post('/admin/v1/brands', brandData, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.brands.create',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async updateBrand(id: string, brandData: any) {
    try {
      const response = await this.catalogClient.patch(`/admin/v1/brands/${id}`, brandData, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.brands.update',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async activateBrand(id: string) {
    try {
      const response = await this.catalogClient.patch(`/admin/v1/brands/${id}/activate`, {}, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.brands.update',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async deactivateBrand(id: string) {
    try {
      const response = await this.catalogClient.patch(`/admin/v1/brands/${id}/deactivate`, {}, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.brands.deactivate',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getCategories(query?: any) {
    try {
      const response = await this.catalogClient.get('/admin/v1/categories', {
        params: query,
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.read',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getCategoryTree() {
    try {
      const response = await this.catalogClient.get('/admin/v1/categories/tree', {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.read',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getCategoryById(id: string) {
    try {
      const response = await this.catalogClient.get(`/admin/v1/categories/${id}`, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.read',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async createCategory(categoryData: any) {
    try {
      const response = await this.catalogClient.post('/admin/v1/categories', categoryData, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.create',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async updateCategory(id: string, categoryData: any) {
    try {
      const response = await this.catalogClient.patch(`/admin/v1/categories/${id}`, categoryData, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.update',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async activateCategory(id: string) {
    try {
      const response = await this.catalogClient.patch(`/admin/v1/categories/${id}/activate`, {}, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.update',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async deactivateCategory(id: string) {
    try {
      const response = await this.catalogClient.patch(`/admin/v1/categories/${id}/deactivate`, {}, {
        headers: {
          'X-Actor-Id': 'ae97a943-dc67-4462-9fa2-48b7ccc15da5',
          'X-Actor-Permissions': 'catalog.categories.deactivate',
        },
      });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Catalog');
    }
  }

  async getInventory(query?: any) {
    try {
      const response = await this.inventoryClient.get('/api/stock', { params: query });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Inventory');
    }
  }

  async getOrders(query?: any) {
    try {
      const response = await this.commerceClient.get('/api/orders', { params: query });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Commerce');
    }
  }

  async getOrderById(id: string) {
    try {
      const response = await this.commerceClient.get(`/api/orders/${id}`);
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Commerce');
    }
  }

  async updateOrderStatus(id: string, status: string) {
    try {
      const response = await this.commerceClient.patch(`/api/orders/${id}/status`, { status });
      return response.data;
    } catch (error) {
      this.handleServiceError(error, 'Commerce');
    }
  }

  private handleServiceError(error: unknown, serviceName: string): never {
    const axiosError = error as AxiosError;

    this.logger.error(`${serviceName} service error:`, {
      status: axiosError.response?.status,
      message: axiosError.message,
    });

    if (axiosError.response?.status === 401) {
      throw new ServiceUnavailableException(`${serviceName} service authentication failed`);
    }

    if (axiosError.code === 'ECONNREFUSED' || axiosError.code === 'ENOTFOUND') {
      throw new ServiceUnavailableException(`${serviceName} service is unavailable`);
    }

    throw new ServiceUnavailableException(`${serviceName} service error`);
  }
}
