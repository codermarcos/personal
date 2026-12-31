import { createGlobalVar, globalStyle, style } from '@vanilla-extract/css';

const lightDark = (light: string, dark: string) =>
	`light-dark(${light}, ${dark})`;

// Reset CSS

globalStyle('*:not(dialog)', {
	margin: 0,
});

globalStyle('img, picture, svg', {
	maxWidth: '100%',
	display: 'block',
});

globalStyle('html', {
	fontFamily: 'Arial, Helvetica, sans-serif',
	height: '100%',
	width: '100%',
});

const bg = createGlobalVar('darkreader-bg--main-background-color', {
	inherits: false,
	syntax: '<color>',
	initialValue: lightDark('#fff', '#000'),
});

const backgroundColorLight = createGlobalVar('light-bg', {
	inherits: false,
	syntax: '<color>',
	initialValue: '#fff',
});

const colorLight = createGlobalVar('light-color', {
	inherits: false,
	syntax: '<color>',
	initialValue: '#000',
});

const backgroundColorDark = createGlobalVar('dark-bg', {
	inherits: false,
	syntax: '<color>',
	initialValue: '#000',
});

const colorDark = createGlobalVar('dark-color', {
	inherits: false,
	syntax: '<color>',
	initialValue: '#fff',
});

const backgroundColor = createGlobalVar('bg', {
	inherits: false,
	syntax: '<color>',
	initialValue: '#fff',
});

const color = createGlobalVar('color', {
	inherits: false,
	syntax: '<color>',
	initialValue: '#000',
});

globalStyle(':root', {
	colorScheme: 'light dark',
	vars: {
		[backgroundColor]: lightDark(backgroundColorLight, backgroundColorDark),
		[color]: lightDark(colorLight, colorDark),
		[bg]: lightDark(backgroundColorLight, backgroundColorDark),
	},
	'@media': {
		'(prefers-color-scheme: dark)': {
			colorScheme: 'dark',
			vars: {
				[backgroundColor]: '#000',
				[color]: '#fff',
				[bg]: '#000',
			},
		},
		'(prefers-color-scheme: light)': {
			colorScheme: 'light',
			vars: {
				[backgroundColor]: '#fff',
				[color]: '#000',
				[bg]: '#fff',
			},
		},
	},
});

globalStyle('*, *::before, *::after', {
	backgroundColor,
	boxSizing: 'border-box',
	color,
	padding: 0,
});

// Styles

export const body = style({
	display: 'flex',
	flexWrap: 'wrap',
	height: '100%',
	lineHeight: 1.5,
	padding: '6px',
	WebkitFontSmoothing: 'antialiased',
	width: '100%',
});

export const icon = style({
	height: 'auto',
	maxWidth: '42px',
	width: '100%',
});

export const profile = style({
	aspectRatio: '1 / 1',
	borderRadius: '10px',
	height: 'auto',
	overflow: 'hidden',
	width: '100%',
});

export const header = style({
	padding: '4px',
	width: '100%',
});

export const name = style({
	fontSize: '12vw',
	fontWeight: 'bold',
});

export const role = style({
	fontSize: '10vw',
	fontWeight: 'bold',
});
