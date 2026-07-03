import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { container } from '../container';
import dotenv from 'dotenv';
import { Request, Response, NextFunction } from 'express';

dotenv.config();

import { envConfig } from '../infrastructure/config/envConfig';

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: envConfig.JWT_SECRET,
};

passport.use(
  new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
      const user = await container.userRepository.findById(jwt_payload.id);
      if (user) {
        return done(null, user);
      }
      return done(null, false);
    } catch (error) {
      return done(error, false);
    }
  })
);

export const authenticateJWT = passport.authenticate('jwt', { session: false });

export const requireRoles = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user: any = req.user;
    
    if (!user) {
      return res.status(401).json({ status: 'error', message: 'Unauthorized' });
    }

    // Role-based access control based on SRS requirements
    if (roles.includes(user.role)) {
      return next();
    }

    return res.status(403).json({ status: 'error', message: 'Forbidden: Insufficient role permissions' });
  };
};
