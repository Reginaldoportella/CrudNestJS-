import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemsRepository: Repository<OrderItem>,
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const { items, ...orderData } = createOrderDto;

    // Criar o pedido
    const order = this.ordersRepository.create(orderData);
    
    // Se há itens, processar
    if (items && items.length > 0) {
      let totalAmount = 0;
      const orderItems: OrderItem[] = [];

      for (const item of items) {
        const product = await this.productsRepository.findOne({
          where: { id: item.productId },
        });

        if (!product) {
          throw new NotFoundException(`Produto com ID ${item.productId} não encontrado`);
        }

        const orderItem = this.orderItemsRepository.create({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: product.price,
        });

        totalAmount += Number(product.price) * item.quantity;
        orderItems.push(orderItem);
      }

      order.totalAmount = totalAmount;
      order.items = orderItems;
    }

    return this.ordersRepository.save(order);
  }

  async findAll(): Promise<Order[]> {
    return this.ordersRepository.find({ 
      relations: ['items', 'items.product'],
    });
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.ordersRepository.findOne({ 
      where: { id },
      relations: ['items', 'items.product'],
    });

    if (!order) {
      throw new NotFoundException(`Pedido com ID ${id} não encontrado`);
    }

    return order;
  }

  // Filtrar por status
  async findByStatus(status: OrderStatus): Promise<Order[]> {
    return this.ordersRepository.find({ 
      where: { status },
      relations: ['items', 'items.product'],
    });
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);
    Object.assign(order, updateOrderDto);
    return this.ordersRepository.save(order);
  }

  // Soft Delete
  async remove(id: number): Promise<void> {
    const order = await this.findOne(id);
    await this.ordersRepository.softRemove(order);
  }

  // Restaurar pedido deletado
  async restore(id: number): Promise<Order> {
    await this.ordersRepository.restore(id);
    return this.findOne(id);
  }

  // Listar incluindo deletados
  async findAllWithDeleted(): Promise<Order[]> {
    return this.ordersRepository.find({ 
      withDeleted: true,
      relations: ['items', 'items.product'],
    });
  }
}
