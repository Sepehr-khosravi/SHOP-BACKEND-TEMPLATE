
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(
    exception: Prisma.PrismaClientKnownRequestError,
    host: ArgumentsHost,
  ): void {
    const response = host.switchToHttp().getResponse();

    const errors: Record<
      string,
      { status: number; message: string }
    > = {
      P2002: {
        status: HttpStatus.CONFLICT,
        message: 'A record with this information already exists.',
      },
      P2025: {
        status: HttpStatus.NOT_FOUND,
        message: 'The requested record was not found.',
      },
      P2003: {
        status: HttpStatus.BAD_REQUEST,
        message: 'A related record does not exist.',
      },
    };

    const error = errors[exception.code];

    response.status(error?.status ?? HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: error?.status ?? HttpStatus.INTERNAL_SERVER_ERROR,
      message: error?.message ?? 'An internal database error occurred.',
      timestamp: new Date().toISOString(),
    });
  }
}
