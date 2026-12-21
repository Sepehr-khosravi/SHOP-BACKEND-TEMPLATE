
import {
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

import { PrismaExceptionFilter } from './prisma-exception.filter';

describe('PrismaExceptionFilter', () => {
  let filter: PrismaExceptionFilter;

  let response: {
    status: jest.Mock;
    json: jest.Mock;
  };

  let host: ArgumentsHost;

  beforeEach(() => {
    filter = new PrismaExceptionFilter();

    response = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    host = {
      switchToHttp: jest.fn().mockReturnValue({
        getResponse: jest.fn().mockReturnValue(response),
      }),
    } as unknown as ArgumentsHost;
  });

  function createPrismaError(code: string) {
    return new Prisma.PrismaClientKnownRequestError(
      'Test database error',
      {
        code,
        clientVersion: 'test-version',
      },
    );
  }

  it('should return 409 for duplicate records (P2002)', () => {
    filter.catch(createPrismaError('P2002'), host);

    expect(response.status).toHaveBeenCalledWith(
      HttpStatus.CONFLICT,
    );

    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.CONFLICT,
        message: 'A record with this information already exists.',
      }),
    );
  });

  it('should return 404 when a record is not found (P2025)', () => {
    filter.catch(createPrismaError('P2025'), host);

    expect(response.status).toHaveBeenCalledWith(
      HttpStatus.NOT_FOUND,
    );
  });

  it('should return 400 for a foreign key error (P2003)', () => {
    filter.catch(createPrismaError('P2003'), host);

    expect(response.status).toHaveBeenCalledWith(
      HttpStatus.BAD_REQUEST,
    );
  });

  it('should return 500 for an unknown Prisma error', () => {
    filter.catch(createPrismaError('UNKNOWN'), host);

    expect(response.status).toHaveBeenCalledWith(
      HttpStatus.INTERNAL_SERVER_ERROR,
    );

    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'An internal database error occurred.',
      }),
    );
  });

  it('should include a timestamp in the response', () => {
    filter.catch(createPrismaError('P2002'), host);

    const body = response.json.mock.calls[0][0];

    expect(body.timestamp).toBeDefined();
    expect(Number.isNaN(Date.parse(body.timestamp))).toBe(false);
  });
});
