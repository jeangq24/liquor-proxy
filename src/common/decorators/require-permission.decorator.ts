import { SetMetadata } from '@nestjs/common';

export const Require = (permission: string) => SetMetadata('permission', permission);
