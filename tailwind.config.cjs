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
        fontFamily: { sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'], display: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'], mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'] },
        // Escala de texto por papel (variáveis em src/styles.css): celular 11/13/15/18/26, desktop 12/14/20/28/42.
        fontSize: {
            micro: [v('tam-micro'), '1.45'],
            apoio: [v('tam-apoio'), '1.5'],
            corpo: [v('tam-corpo'), '1.5'],
            campo: [v('tam-campo'), '1.4'],
            chamada: [v('tam-chamada'), '1.35'],
            subtitulo: [v('tam-subtitulo'), '1.4'],
            titulo: [v('tam-titulo'), '1.2'],
            'numero-chave': [v('tam-numero-chave'), '1.15'],
            'titulo-pagina': [v('tamanho-titulo-pagina'), '1.15'],
            unidade: v('tam-unidade'),
        },
        borderRadius: { none: '0', marca: '4px', controle: '8px', card: '12px', folha: '24px', full: '9999px' },
        boxShadow: { none: 'none', camada: 'var(--sombra-camada)' },
        extend: {
            // Alturas de controle visíveis e padding horizontal (design-standards.md, "Estilização").
            spacing: {
                'controle-pequeno': v('controle-pequeno'),
                controle: v('controle'),
                'controle-cta': v('controle-cta'),
                'controle-x': v('controle-px'),
                'controle-cta-x': v('controle-cta-px'),
            },
        },
    },
    plugins: [],
};
