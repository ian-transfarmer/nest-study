import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: (error?: any) => void) {
    const { method, originalUrl } = req;
    const start = Date.now();

    res.on('finish', () => {
      const ms = Date.now() - start;
      const userId = req.user ? req.user.id : 'unknown';
      const logMessage = `${method} ${originalUrl} ${res.statusCode} - ${ms}ms - [${userId}]`;

      if (res.statusCode >= 500) {
        this.logger.error(logMessage);
      } else if (res.statusCode >= 400) {
        this.logger.warn(logMessage);
      } else {
        this.logger.log(logMessage);
      }
    });
    next();
  }
}
