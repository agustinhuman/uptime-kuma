const test = require("node:test");
const assert = require("node:assert");

/**
 * Test parameter extraction logic for push API
 * The push API should support both query parameters (GET) and body parameters (POST)
 * Body parameters should take precedence when both are provided
 */
test("Push API parameter extraction - query only", async (t) => {
    // Simulate GET request with query parameters
    const request = {
        query: { msg: "Test message",
            ping: "123",
            status: "up" },
        body: {}
    };

    const params = { ...request.query,
        ...request.body };
    const msg = params.msg || "OK";
    const ping = parseFloat(params.ping) || null;
    const status = params.status || "up";

    assert.strictEqual(msg, "Test message");
    assert.strictEqual(ping, 123);
    assert.strictEqual(status, "up");
});

test("Push API parameter extraction - body only", async (t) => {
    // Simulate POST request with body parameters
    const request = {
        query: {},
        body: { msg: "Body message",
            ping: "456",
            status: "down" }
    };

    const params = { ...request.query,
        ...request.body };
    const msg = params.msg || "OK";
    const ping = parseFloat(params.ping) || null;
    const status = params.status || "up";

    assert.strictEqual(msg, "Body message");
    assert.strictEqual(ping, 456);
    assert.strictEqual(status, "down");
});

test("Push API parameter extraction - body takes precedence", async (t) => {
    // Simulate POST request with both query and body parameters
    // Body should take precedence
    const request = {
        query: { msg: "Query message",
            ping: "111",
            status: "up" },
        body: { msg: "Body message",
            ping: "222" }
    };

    const params = { ...request.query,
        ...request.body };
    const msg = params.msg || "OK";
    const ping = parseFloat(params.ping) || null;
    const status = params.status || "up";

    assert.strictEqual(msg, "Body message", "Body msg should override query msg");
    assert.strictEqual(ping, 222, "Body ping should override query ping");
    assert.strictEqual(status, "up", "Query status should be used when not in body");
});

test("Push API parameter extraction - defaults", async (t) => {
    // Test default values when no parameters provided
    const request = {
        query: {},
        body: {}
    };

    const params = { ...request.query,
        ...request.body };
    const msg = params.msg || "OK";
    const ping = parseFloat(params.ping) || null;
    const status = params.status || "up";

    assert.strictEqual(msg, "OK", "Should use default message");
    assert.strictEqual(ping, null, "Should be null when ping is not provided");
    assert.strictEqual(status, "up", "Should use default status");
});

test("Push API parameter extraction - invalid ping", async (t) => {
    // Test handling of invalid ping values
    const request = {
        query: { ping: "invalid" },
        body: {}
    };

    const params = { ...request.query,
        ...request.body };
    const ping = parseFloat(params.ping) || null;

    assert.strictEqual(ping, null, "Invalid ping should result in null");
});
