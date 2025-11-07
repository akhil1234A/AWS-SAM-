import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({});

export const handler = async (event) => {
    try {
        const body = JSON.parse(event.body);

        const userId = uuidv4();
        const name = body.name;
        const email = body.email;

        await client.send(
            new PutItemCommand({
                TableName: process.env.USERS_TABLE,
                Item: {
                    userId: { S: userId },
                    name: { S: name },
                    email: { S: email },
                },
            })
        );

        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "User created successfully",
                user: { userId, name, email },
            }),
        };
    } catch (err) {
        console.error(err);
        return { statusCode: 500, body: JSON.stringify({ error: "Server error" }) };
    }
};
