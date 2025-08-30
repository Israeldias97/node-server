
import { isUtf8 } from 'buffer';
import http from 'http';

const PORT = 3333

const server = http.createServer((request, response) => {  
    
    const {url, method} = request;

    response.setHeader("Content-type", "text/plain; charset=utf8")

    response.write(
        `
        Requisição na url: ${url}
        Requisição no método: ${method}
        `     
    );
    
    response.end();
});

server.listen(PORT, 'localhost', () => {
    console.log(`Server running at http://localhost:${PORT}.`);
});
