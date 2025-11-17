const  startServer  = require("./server");
const  initMongoDB  = require("./db/initMongoDB");

const bootstrap = async () => {
  await initMongoDB();
  startServer();
};

bootstrap();
