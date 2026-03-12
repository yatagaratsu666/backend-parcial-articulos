import AbstractGeneralRouter from "../../../../domain/api/AbstractGeneralRouter";
import AuthController from "../controller/AuthController";

export default class GeneralRouter extends AbstractGeneralRouter {

  constructor(
    private readonly authController: AuthController,
  ) {
    super("/api/v1.0");

    this.routes();
  }

  protected override routes(): void {
    this.router.post("/auth/login", (req, res) =>
      this.authController.login(req, res)
    );
  }
}
