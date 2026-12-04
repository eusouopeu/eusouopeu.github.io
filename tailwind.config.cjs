/** @type {import('tailwindcss').Config} */
// Só os tokens do padrão (src/styles.css): a paleta, os tamanhos e os raios padrão do Tailwind ficam fora.
const v = (nome) => `var(--${nome})`;
const cores = ['fundo', 'barra', 'superficie', 'suave', 'texto', 'texto-2', 'texto-sub', 'borda', 'borda-forte', 'borda-card',
    'primaria', 'primaria-forte', 'primaria-suave', 'primaria-linha', 'sobre-primaria', 'destaque', 'selo', 'selo-suave',
    'selo-neutro', 'sobre-destaque', 'sobre-destaque-2', 'serie-1', 'serie-2', 'serie-3', 'serie-4', 'ok', 'alerta', 'erro', 'foco'];
module.exports = {
    content: ['./src/**/*.{js,jsx,html}', './404.html'],
    theme: {
        colors: { transparent: 'transparent', current: 'currentColor', ...Object.fromEntries(cores.map((c) => [c, v(c)])) },
        fontFamily: { sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'], display: ['"Source Serif 4"', 'Georgia', 'serif'], serif: ['"Source Serif 4"', 'Georgia', 'serif'], mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'] },
        fontSize: {
            apoio: ['0.875rem', '1.5'],
            corpo: ['1rem', '1.5'],
            subtitulo: ['1.125rem', '1.3'],
            titulo: ['1.5rem', '1.2'],
            'numero-chave': ['2rem', '1.15'],
            'titulo-pagina': ['var(--tamanho-titulo-pagina)', '1.15'],
            'numero-destaque': ['var(--tamanho-numero-destaque)', '1.05'],
        },
        borderRadius: { none: '0', marca: '4px', controle: '12px', card: '16px', folha: '24px', full: '9999px' },
        boxShadow: { none: 'none', camada: 'var(--sombra-camada)' },
        extend: {},
    },
    plugins: [],
};
