import ServerFactory from "./api/infrastructure/adapter/api/factory/ServerFactory";
import GeneralRouterFactory from "./auth/infrastructure/adapter/api/factory/GeneralRouterFactory";
import ArticleRouterFactory from "./article/infrastructure/adapter/api/factory/ArticleRouterFactory";
import FavoriteRouterFactory from "./favorite/infrastructure/adapter/api/factory/FavoriteRouterFactory";

async function bootstrap() {

  const authRouter = await GeneralRouterFactory.create();
  const articleRouter = await ArticleRouterFactory.create();
  const favoriteRouter = await FavoriteRouterFactory.create();

  const server = ServerFactory.create([
    authRouter,
    articleRouter,
    favoriteRouter
  ]);

  server.start();

}

bootstrap();