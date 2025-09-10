1 ---- npm init, for package.json
2 ---- npm i react react-dom
3 ---- npm i -D webpack webpack-cli webpack-dev-server
4 ---- create index.js and App.jsx
5 ---- webpack.config.js(path import, module.exports={}
6 ---- now add webpack script in package.json
7 ---- npm install --save-dev @babel/core @babel/cli @babel/preset-env babel-loader @babel/preset-react
8 ---- create babel.config.json {"presets":["@babel/preset-env","@babel/preset-react"]}
9 ---- now add modules and different rules in it module:{rules:{test:/\.jsx?$/, exclude:/node_modules/,use:"babel-loader "},{test:/\.css$/,use:["css-loader","style-loader"]}}
10 --- npm i -D html-webpack-plugin
11 --- import it in webpack and use
            plugins: [new htmlWebpackPlugin({
                template: path.resolve(__dirname, "public/index.html"),
                inject: "body"
                }),
            ],
                devServer: {
                    port: 3000,
                    static: path.resolve(\_\_dirname, "public"),
                    open: true
                }
12 --- Add script "start":"webpack serve  --open"
13 --- Run npm run start (opens server).