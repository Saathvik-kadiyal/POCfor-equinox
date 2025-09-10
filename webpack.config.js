const path = require('path');
const htmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  entry: './src/index.js',
  mode: "development",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "public"),
    clean: true,
  },
  resolve: {
    extensions: [".js", ".jsx"]
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 3000,
    historyApiFallback: true,
  },
  module: {
    rules: [
       {
        test: /\.module\.css$/, 
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]___[hash:base64:5]',
              },
              importLoaders: 1,
            },
          },
        ],
      },
      {
        test: /\.(js|jsx)?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
  test: /\.css$/,
  exclude: /\.module\.css$/,
  use: ['style-loader', 'css-loader']
},
      {
        test: /\.(png|jpeg|jpg|svg|gif|mp4|mov)$/i,
        type: "asset/resource",
      },
    ],
  },
  plugins: [new htmlWebpackPlugin({
    template: path.resolve(__dirname, "public/index.html"),
    inject: "body"
  }),
  ],
}