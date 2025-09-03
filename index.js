const http = require("http");
const { send } = require("process");
const url = require("url");


let items = [];
let id = 1;



function sendJson(res,status,data){
    res.writeHead(status,{"Content-Type":"application/json"});
    res.end(JSON.stringify(data));

}

function parseBody(req,callback){
    let body = '';
    req.on("data",chunk=>body += chunk.toString());
    req.on("end",()=>{
        try{
            const data = JSON.parse(body);
            callback(null,data);

        }catch(err){
            callback(err)
        }
    });
}


const server = http.createServer((req,res)=>{
    const parsedUrl = url.parse(req.url,true);
    const method = req.method;
    const path = parsedUrl.pathname;



    if(method ==='POST'&& path ==="/create"){
        parseBody(req,(err,data)=>{
            if(err) return sendJson(res,400,{error:"Invalid JSON"});
            


            const newItem = {id:id++,...data};
            items.push(newItem);
            sendJson(res,201,{message:"Item created successfully",item:newItem});
        });
    }else if(method === 'GET'&& path==='/items'){
        sendJson(res,200,{items});
    }else if(method === 'PUT' && path.startsWith('/update/')){
        const id = parseInt(path.split('/')[2]);
        parseBody(req,(err,data)=>{
            if(err) return sendJson(res,400,{error:"Invalid JSON"});

            const index = item.findIndex(item => item.id === id);
            if(index === -1) return sendJson(res,404,{error:"Item not found"});
            items[index]= {...items[index],...data};
            sendJson(res,200,{message:"Item updated successfully",item:items[index]});

        });

    }else if(method === 'DELETE' && path.startsWith("/delete/")){
        const id = parseInt(path.split('/')[2]);
        const index = items.findIndex(items => item.id === id);
        if(index === -1) return sendJson(res,404,{error:"Item not found"});

        const deleted = items.splice(index,1)[0];
        sendJson(res , 200 ,{message:"Item deleted successfully", item:deleted});
    }else{
        sendJson(res,404, {error:"Not found"});
    }
});

server.listen(5000,()=>{
    console.log("Server listening on port localhost:5000");
});