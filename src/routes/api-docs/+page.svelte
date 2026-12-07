<script>
    import { onMount } from "svelte";

    function carregarScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.body.appendChild(script);
        });
    }

    onMount(async () => {
        try {
            await carregarScript("/swagger-ui/swagger-ui-bundle.js");
            await carregarScript("/swagger-ui/swagger-ui-standalone-preset.js");

            window.SwaggerUIBundle({
                url: "/api/docs",
                dom_id: "#swagger-ui",
                deepLinking: true,
                presets: [
                    window.SwaggerUIBundle.presets.apis,
                    window.SwaggerUIStandalonePreset
                ],
                layout: "StandaloneLayout"
            });
        } catch (erro) {
            console.error("Erro ao carregar o Swagger UI:", erro);
        }
    });
</script>

<svelte:head>
    <title>Documentação da API - SvelteKit</title>
    <link rel="stylesheet" href="/swagger-ui/swagger-ui.css" />
</svelte:head>

<div id="swagger-ui"></div>
