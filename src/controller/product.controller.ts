import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/product.service";
import type { TProduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";

export const productController = async (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method;
    // /products => /products/1 => ['','products', '1']

    const urlParts = url?.split("/");
    // console.log(urlParts);
    const id = urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null

    // Get all products
    if (url === '/products' && method === "GET") {

        // const products = [
        //     {
        //         id: 1,
        //         name: "Product -1"
        //     }
        // ]

        const products = readProduct();

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            message: "Products retrieved successfully",
            data: products
        }));
    } else if (method === "GET" && id !== null) {
        // Get a single product
        const products = readProduct();
        const product = products.find((p: TProduct) => p.id === id);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            message: "Product retrieved successfully",
            data: product
        }));
    } else if (method === "POST" && url === '/products') {
        // Created product by post method
        const body = await parseBody(req);
        const products = readProduct(); // [{},{},{}]
        // console.log(body)
        const newProduct = {
            id: Date.now(),
            ...body,
        }
        products.push(newProduct) // [{},{},{},{New}]
        // console.log(products);
        insertProduct(products);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            message: "Product created successfully",
            data: newProduct
        }));
    } else if (method === "PUT" && id !== null) {
        const body = await parseBody(req);
        const products = readProduct();
        const index = products.findIndex((p: TProduct) => p.id === id);
        // console.log(index);
        if (index < 0) {
            res.writeHead(404, { "content-type": "application/json" });
            res.end(JSON.stringify({
                message: "Product not found",
                data: null
            }));
        }

        // console.log(products[index])

        products[index] = { id: products[index].id, ...body };
        insertProduct(products);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            message: "Product updated successfully",
            data: products[index]
        }));
    } else if (method === "DELETE" && id !== null) {
        const products = readProduct();
        const index = products.findIndex((p: TProduct) => p.id === id)
        if(index < 0){
            res.writeHead(404, { "content-type": "application/json" });
            res.end(JSON.stringify({
                message: "Product not found",
                data: null
            }));
        }

        products.splice(index, 1)
        // console.log(products)
        insertProduct(products);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            message: "Product deleted successfully",
            data: null
        }));
    }

}