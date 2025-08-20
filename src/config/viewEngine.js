import express from 'express';

const configViewEngine = (app) => {
  // Thiết lập thư mục tĩnh chứa images, css,...
  app.use(express.static("./src/public"));

  // Thiết lập viewEngine
  app.set("view engine", "ejs");

  // Thiết lập thư mục chứa views
  app.set("views", "./src/views");
};

module.exports = configViewEngine;