
import 'reflect-metadata';

import { GLOBAL_MODULE_METADATA, MODULE_METADATA } from '@nestjs/common/constants';

import { PrismaModule } from './prisma.module';
import { PrismaService } from './prisma.service';

describe('PrismaModule', () => {
  it('should be defined', () => {
    expect(PrismaModule).toBeDefined();
  });

  it('should be registered as a global module', () => {
    expect(
      Reflect.getMetadata(GLOBAL_MODULE_METADATA, PrismaModule),
    ).toBe(true);
  });

  it('should register PrismaService as a provider', () => {
    const providers = Reflect.getMetadata(
      MODULE_METADATA.PROVIDERS,
      PrismaModule,
    );

    expect(providers).toContain(PrismaService);
  });

  it('should export PrismaService', () => {
    const exports = Reflect.getMetadata(
      MODULE_METADATA.EXPORTS,
      PrismaModule,
    );

    expect(exports).toContain(PrismaService);
  });
});
