type UserId = string & { readonly brand: unique symbol }

function isUserId(value: unknown): value is UserId {
    if (typeof value !== "string") return false;
    const regex =/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return regex.test(value)
}

function getUserProfile(id: UserId) {
    console.log("Пользователь с таким UserId существует")
}

const input: unknown = "36b8f84d-df4e-4d49-b662-bcde71a8764f";

if (isUserId(input)) {
    getUserProfile(input);
} else {
    console.log("Это не UserId")
}
