
import { configurationValidationSchema } from './validation';

describe('Configuration validation', () => {
  const validEnvironment = {
    NODE_ENV: 'development',
    APP_NAME: 'Test Shop',
    PORT: '3000',
    API_PREFIX: 'api/v1',
    DATABASE_URL:
      'postgresql://postgres:password@localhost:5432/shop_backend',
    JWT_ACCESS_SECRET: 'a'.repeat(32),
    JWT_REFRESH_SECRET: 'b'.repeat(32),
  };

  it('should accept valid environment variables', () => {
    const { error } = configurationValidationSchema.validate(
      validEnvironment,
    );

    expect(error).toBeUndefined();
  });

  it('should reject a missing database URL', () => {
    const environment = {
      ...validEnvironment,
      DATABASE_URL: undefined,
    };

    const { error } = configurationValidationSchema.validate(
      environment,
    );

    expect(error).toBeDefined();
  });

  it('should reject a missing JWT access secret', () => {
    const environment = {
      ...validEnvironment,
      JWT_ACCESS_SECRET: undefined,
    };

    const { error } = configurationValidationSchema.validate(
      environment,
    );

    expect(error).toBeDefined();
  });

  it('should reject a missing JWT refresh secret', () => {
    const environment = {
      ...validEnvironment,
      JWT_REFRESH_SECRET: undefined,
    };

    const { error } = configurationValidationSchema.validate(
      environment,
    );

    expect(error).toBeDefined();
  });

  it('should reject an invalid environment', () => {
    const environment = {
      ...validEnvironment,
      NODE_ENV: 'invalid',
    };

    const { error } = configurationValidationSchema.validate(
      environment,
    );

    expect(error).toBeDefined();
  });

  it('should reject an invalid port', () => {
    const environment = {
      ...validEnvironment,
      PORT: '99999',
    };

    const { error } = configurationValidationSchema.validate(
      environment,
    );

    expect(error).toBeDefined();
  });

  it('should reject short JWT secrets', () => {
    const environment = {
      ...validEnvironment,
      JWT_ACCESS_SECRET: 'short',
    };

    const { error } = configurationValidationSchema.validate(
      environment,
    );

    expect(error).toBeDefined();
  });
});
