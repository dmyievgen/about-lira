const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { siteUrl } = require('./src/site-config.json');
const navigation = require('./src/i18n/navigation.json');

const isDev = process.env.NODE_ENV !== 'production';
const socialImageUrl = `${siteUrl}/public/about-lira/lira-example.webp`;
const injectSiteUrl = (content) => content.toString().replaceAll('{{SITE_URL}}', siteUrl);

const pages = [
  {
    filename: 'index.html',
    path: '/',
    heading: 'Про ліру',
    title: 'Про ліру | Українська колісна ліра',
    description: 'Історія, будова та звучання української колісної ліри — традиційного струнного інструмента лірників.',
  },
  {
    filename: 'about-performer/index.html',
    path: '/about-performer/',
    heading: 'Про виконавця',
    title: 'Про виконавця | Українська колісна ліра',
    description: 'Євген Дмитриченко — дослідник української традиційної музики та виконавець на колісній лірі.',
  },
  {
    filename: 'donate/index.html',
    path: '/donate/',
    heading: 'Донат',
    title: 'Донат | Українська колісна ліра',
    description: 'Підтримати музичну й дослідницьку діяльність виконавця на українській колісній лірі.',
  },
  {
    filename: 'contact/index.html',
    path: '/contact/',
    heading: 'Контакти',
    title: 'Контакти | Українська колісна ліра',
    description: 'Контакти виконавця на українській колісній лірі: Instagram та електронна пошта.',
  },
];

module.exports = {
  entry: './src/index.ts',

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/bundle.[contenthash].js',
    clean: true,
    publicPath: '/',
  },

  resolve: {
    extensions: ['.ts', '.js'],
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.(scss|sass)$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'sass-loader',
        ],
      },
    ],
  },

  plugins: [
    ...pages.map((page) => new HtmlWebpackPlugin({
      template: './src/index.html',
      filename: page.filename,
      pageTitle: page.title,
      pageDescription: page.description,
      initialHeading: page.heading,
      canonicalUrl: `${siteUrl}${page.path}`,
      siteUrl,
      socialImageUrl,
      initialNavigation: navigation.uk,
    })),
    new MiniCssExtractPlugin({
      filename: 'css/styles.[contenthash].css',
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/assets',
          to: 'public',
          noErrorOnMissing: true,
          globOptions: { ignore: ['**/.DS_Store'] },
        },
        {
          from: 'src/static',
          to: '.',
          noErrorOnMissing: true,
          transform: injectSiteUrl,
        },
      ],
    }),
  ],

  devServer: {
    static: {
      directory: path.resolve(__dirname, 'dist'),
    },
    historyApiFallback: true,
    port: 3000,
    open: true,
    hot: true,
  },

  devtool: isDev ? 'inline-source-map' : false,

  mode: isDev ? 'development' : 'production',
};
