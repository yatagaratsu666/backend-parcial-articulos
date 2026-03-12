import AbstractGeneralRouter from "../../../../domain/api/AbstractGeneralRouter";
import AuthController from "../controller/AuthController";
import AuthRouter from "../router/GeneralRouter";

import LoginUseCase from "../../../../application/usecase/LoginUseCase";
import AuthService from "../../../../application/service/AuthService";

import JsonUserRepository from "../../../repository/JsonUserRepository";
import JsonUserDBC from "../../../../../shared/infrastructure/dbc/users/UserDBC";

import JwtConfig from "../../../../../shared/infrastructure/security/JwtConfig";
import JwtRepository from "../../../repository/JWTRepository";

export default class GeneralRouterFactory {

  static readonly create = async (): Promise<AbstractGeneralRouter> => {

    // DBC
    const userDBC = await JsonUserDBC.getInstance();

    // Repository
    const userRepository = new JsonUserRepository(userDBC);

    // JWT
    const jwtConfig = JwtConfig.getInstance();
    const jwtRepository = new JwtRepository(jwtConfig);

    // Service
    const authService = new AuthService(userRepository, jwtRepository);

    // UseCase
    const loginUseCase = new LoginUseCase(authService, jwtRepository);

    // Controller
    const authController = new AuthController(loginUseCase);

    // Router
    const authRouter = new AuthRouter(authController);

    return authRouter;

  };

}