// Supports: Deno, Bun, Node.js >= 18 (ts-node)
// Example using POST with JSON body
const pushURL : string = "https://example.com/api/push/key";
const interval : number = 60;

const push = async () => {
    await fetch(pushURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            status: 'up',
            msg: 'OK'
            // ping: 123 // Optional: Response time in milliseconds
        })
    });
    console.log("Pushed!");
};

push();
setInterval(push, interval * 1000);
