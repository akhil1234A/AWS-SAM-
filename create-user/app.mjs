import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({
    region: "ap-south-1",
});

const USERS_TABLE = "Users";

export const handler = async (event) => {
    try {
        const body = JSON.parse(event.body);
        const { userId, name } = body;

        const params = {
            TableName: USERS_TABLE,
            Item: {
                userId: { S: userId },
                name: { S: name },
            },
        };

        await client.send(new PutItemCommand(params));

        return {
            statusCode: 201,
            body: JSON.stringify({ message: "User created", userId }),
        };
    } catch (err) {
        console.error("Error:", err);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: err.message }),
        };
    }
};
