import { Controller, Get, Post, Patch, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ProxyService } from './proxy.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Require } from '../common/decorators/require-permission.decorator';
import { ApiResponse } from '../shared/types/response.types';

@Controller('api')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ProxyController {
  constructor(private proxyService: ProxyService) {}

  @Get('products')
  @Require('catalog:read')
  async getProducts(@Query() query?: any): Promise<ApiResponse> {
    const data = await this.proxyService.getProducts(query);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('products/:id')
  @Require('catalog:read')
  async getProductById(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.getProductById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('v1/catalog/brands')
  @Require('catalog:read')
  async getBrands(@Query() query?: any): Promise<ApiResponse> {
    const data = await this.proxyService.getBrands(query);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('v1/catalog/brands/:id')
  @Require('catalog:read')
  async getBrandById(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.getBrandById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('v1/catalog/brands')
  @Require('catalog:write')
  async createBrand(@Body() brandData: any): Promise<ApiResponse> {
    const data = await this.proxyService.createBrand(brandData);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('v1/catalog/brands/:id')
  @Require('catalog:write')
  async updateBrand(@Param('id') id: string, @Body() brandData: any): Promise<ApiResponse> {
    const data = await this.proxyService.updateBrand(id, brandData);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('v1/catalog/brands/:id/activate')
  @Require('catalog:write')
  async activateBrand(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.activateBrand(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('v1/catalog/brands/:id/deactivate')
  @Require('catalog:write')
  async deactivateBrand(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.deactivateBrand(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('v1/catalog/categories')
  @Require('catalog:read')
  async getCategories(@Query() query?: any): Promise<ApiResponse> {
    const data = await this.proxyService.getCategories(query);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('v1/catalog/categories/tree')
  @Require('catalog:read')
  async getCategoryTree(): Promise<ApiResponse> {
    const data = await this.proxyService.getCategoryTree();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('v1/catalog/categories/:id')
  @Require('catalog:read')
  async getCategoryById(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.getCategoryById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('v1/catalog/categories')
  @Require('catalog:write')
  async createCategory(@Body() categoryData: any): Promise<ApiResponse> {
    const data = await this.proxyService.createCategory(categoryData);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('v1/catalog/categories/:id')
  @Require('catalog:write')
  async updateCategory(@Param('id') id: string, @Body() categoryData: any): Promise<ApiResponse> {
    const data = await this.proxyService.updateCategory(id, categoryData);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('v1/catalog/categories/:id/activate')
  @Require('catalog:write')
  async activateCategory(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.activateCategory(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('v1/catalog/categories/:id/deactivate')
  @Require('catalog:write')
  async deactivateCategory(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.deactivateCategory(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('stock')
  @Require('inventory:read')
  async getInventory(@Query() query?: any): Promise<ApiResponse> {
    const data = await this.proxyService.getInventory(query);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('orders')
  @Require('orders:read')
  async getOrders(@Query() query?: any): Promise<ApiResponse> {
    const data = await this.proxyService.getOrders(query);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('orders/:id')
  @Require('orders:read')
  async getOrderById(@Param('id') id: string): Promise<ApiResponse> {
    const data = await this.proxyService.getOrderById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }
}
