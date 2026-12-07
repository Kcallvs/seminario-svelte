export function obterToken(request, cookies) {
    const tokenBearer = request.headers
        .get("authorization")
        ?.match(/^Bearer\s+(.+)$/i)?.[1];

    return tokenBearer || cookies.get("sessao") || null;
}
