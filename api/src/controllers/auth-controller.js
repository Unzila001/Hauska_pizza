import {
  changePasswordSchema,
  loginSchema,
  profileSchema,
  registerSchema,
} from "../schemas/auth-schema.js";
import {
  clearSessionCookie,
  setSessionCookie,
} from "../utils/session-cookie.js";

export class AuthController {
  #authService;

  constructor(authService) {
    this.#authService = authService;
  }

  login = async (req, res) => {
    const { rememberMe, ...credentials } = loginSchema.parse(req.body ?? {});
    const session = await this.#authService.login(credentials);

    setSessionCookie(res, session.token, rememberMe);

    return res.json({ user: session.user });
  };

  register = async (req, res) => {
    const { rememberMe, ...details } = registerSchema.parse(req.body ?? {});
    const session = await this.#authService.register(details);

    setSessionCookie(res, session.token, rememberMe);

    return res.status(201).json({ user: session.user });
  };

  logout = (req, res) => {
    clearSessionCookie(res);

    return res.status(204).end();
  };

  getMe = async (req, res) => {
    if (!res.locals.user) {
      return res.json({ user: null });
    }

    const user = await this.#authService.getMe(res.locals.user);

    return res.json({ user });
  };

  updateProfile = async (req, res) => {
    const details = profileSchema.parse(req.body ?? {});
    const user = await this.#authService.updateProfile(
      res.locals.user,
      details,
    );

    return res.json({ user });
  };

  changePassword = async (req, res) => {
    const { currentPassword, newPassword } = changePasswordSchema.parse(
      req.body ?? {},
    );
    const result = await this.#authService.changePassword(
      res.locals.user,
      currentPassword,
      newPassword,
    );

    return res.json(result);
  };
}
