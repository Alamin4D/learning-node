import type { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controller/product.controller";

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
    // console.log(req.url); // '/', '/products'
    // console.log(req.method); // "GET", "POST", "PUT", "DELETE"


    const url = req.url;
    const method = req.method;

    if (url === '/' && method === "GET") {
        // console.log("This is root route");
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "Welcome to server" }));
    } else if (url?.startsWith('/products')) {
        productController(req, res);
    }
    else {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "Server not found" }));
    }
}