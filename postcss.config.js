import postcssPresetEnv from "postcss-preset-env";
import { purgeCSSPlugin } from "@fullhuman/postcss-purgecss";
import cssnanoPlugin from "cssnano";

const isProd = process.env.NODE_ENV === "production";

export default {
    plugins: [
        postcssPresetEnv(),

        ...(isProd
        ? [
            purgeCSSPlugin({
                content: ["index.html", "./src/main.jsx", "./src/App.jsx", "./src//**/*.{jsx}"],
                safelist: []
            }),
            cssnanoPlugin(),
        ]
        : []
        )
    ]
}
