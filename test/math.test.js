import { divide } from "../math";
import assert from 'assert';

try {
    assert.strictEqual(divide(10, 2), 5);
    // trigger Bug
    assert.throws(() => divide(10, 0), /Division by zero/);

    console.log("Pass");
} catch (error) {
    console.error("Fail:", error.message);
    process.exit(1);
}