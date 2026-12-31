import * as webpack from 'webpack';

import { resolve } from 'path';

import CopyPlugin from 'copy-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import HtmlBundlerPlugin from 'html-bundler-webpack-plugin';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';
import WatchExternalFilesPlugin from 'webpack-watch-files-plugin';
import HtmlInlineCssWebpackPlugin from 'html-inline-css-webpack-plugin';

import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';

import pkg from './package.json';

type Language = 'pt' | 'en';

const distPath = pkg.bundle;
const rootOutDir = resolve(distPath);

const configurationForStyle: webpack.Configuration = {
	mode: process.env.NODE_ENV === 'development' ? 'development' : 'production',
	name: 'styles',
	entry: {
		styles: './src/styles.ts',
	},
	// Keeps the dev server out of this bundle: the pages read dist/styles.* from
	// disk, in Node, so it can't live in memory nor receive the HMR client.
	// @ts-expect-error webpack accepts `false`, but the dev server types don't
	devServer: false,
	resolve: {
		extensions: ['.ts', '.js', '.css'],
	},
	experiments: {
		outputModule: true,
	},
	output: {
		path: rootOutDir,
		library: {
			type: 'commonjs',
		},
		filename: '[name].js',
	},
	module: {
		rules: [
			{
				test: /\.ts$/,
				use: 'ts-loader',
				exclude: [
					/node_modules/,
				],
			},
			{
				test: /\.css$/i,
				use: [
					MiniCssExtractPlugin.loader,
					{
						loader: 'css-loader',
					},
				],
			},
		],
	},
	optimization: {
		minimizer: [
			new CssMinimizerPlugin(),
		],
	},
	plugins: [
		new VanillaExtractPlugin(),
		new MiniCssExtractPlugin(),
	]
};

const getByLanguage = (l?: Language): webpack.Configuration => {
	const isRoot = typeof l === 'undefined';
	const language: Language = l || 'pt';
	const outDir = isRoot ? rootOutDir : resolve(distPath, language);

	return {
		mode: process.env.NODE_ENV === 'development' ? 'development' : 'production',
		output: {
			path: outDir,
			filename: '[name].js',
		},
		devServer: {
			host: '0.0.0.0',
		},
		module: {
			rules: [
				{
					test: /\.ts$/,
					use: 'ts-loader',
					exclude: [
						/node_modules/,
					],
				},
				{
					test: /\.css$/i,
					use: 'css-loader',
				},
			],
		},
		resolve: {
			extensions: ['.pug', '.ts', '.js', '.css'],
			alias: {
				'@partials': resolve('./src/partials/'),
			},
		},
		plugins: [
			new WatchExternalFilesPlugin({
				files: ['./src/**/*.ts',]
			}),
			new CopyPlugin({
				patterns: [
					{
						from: resolve('./src', 'static'),
						to: resolve(outDir),
					},
				],
			}),
			new MiniCssExtractPlugin(),
			new HtmlBundlerPlugin({
				entry: {
					index: {
						import: `./src/index.pug`,
						data: `./src/i18n/${language}.mjs`,
					}
				},
				css: {
					inline: true,
				},
				// The pages read the styles and the content from there, so rebuild
				// them on change
				watchFiles: {
					paths: [rootOutDir, resolve('./src/i18n')],
					includes: [/[\\/]styles\.(css|js)$/, /[\\/]content\.mjs$/],
				},
				preprocessor: 'pug',
			}),
			new HtmlInlineCssWebpackPlugin(),
		],
		dependencies: ['styles'],
	};
};

export const parallelism = 1;

export default process.env.NODE_ENV === 'development'
	? [configurationForStyle, getByLanguage('en')]
	: [configurationForStyle, getByLanguage(), getByLanguage('en')];
