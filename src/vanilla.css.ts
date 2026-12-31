import {
	createGlobalVar,
	globalStyle,
	style,
	StyleRule,
} from '@vanilla-extract/css';
import { border, em, padding } from 'csx';

// The old layout was drawn on a 0.22em scale, so every size is a multiple of it
const size = (n: number) => Number((n * 0.22).toFixed(2));

const desktop = '(min-width: 481px)';
const mobile = '(max-width: 480px)';
const print = 'print';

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

globalStyle('ul, ol', {
	listStyle: 'none',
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
	inherits: true,
	syntax: '<color>',
	initialValue: '#fff',
});

const color = createGlobalVar('color', {
	inherits: true,
	syntax: '<color>',
	initialValue: '#000',
});

// The color is inherited from here, so the links keep the browser default
globalStyle(':root', {
	color,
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
		// Paper is always light, even when the system prefers dark
		[print]: {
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
	padding: 0,
});

// Shared rules

const mutedColor = lightDark('#505050', '#b0b0b0');
const borderRadius = em(size(2));
const line = border({ style: 'solid', color, width: 1 });

// 720px of content plus the 4px of padding on each side
const contentMaxWidth = '728px';

const scrollbar: StyleRule = {
	'::-webkit-scrollbar': {
		borderRadius,
		height: em(size(2)),
		width: em(size(2)),
	},
	'::-webkit-scrollbar-track': {
		borderRadius,
		boxShadow: 'inset 0 0 6px rgba(0, 0, 0, 0.3)',
	},
	'::-webkit-scrollbar-thumb': {
		backgroundColor: 'darkgrey',
		borderRadius,
		outline: '1px solid slategrey',
	},
};

// Styles

export const body = style({
	...scrollbar,
	display: 'flex',
	flexWrap: 'wrap',
	height: '100%',
	justifyContent: 'center',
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

const profileSizeDesktop = em(size(48));

export const profile = style({
	aspectRatio: '1 / 1',
	borderRadius: '10px',
	height: 'auto',
	overflow: 'hidden',
	width: '100%',
	'@media': {
		[desktop]: {
			gridRow: '1 / 3',
			width: profileSizeDesktop,
		},
	},
});

globalStyle(`${profile} img`, {
	aspectRatio: '1 / 1',
	objectFit: 'cover',
	width: '100%',
});

export const header = style({
	padding: '4px',
	width: '100%',
	'@media': {
		[desktop]: {
			columnGap: em(size(8)),
			display: 'grid',
			gridTemplateColumns: `${profileSizeDesktop} auto`,
			marginTop: '15px',
			maxWidth: contentMaxWidth,
		},
	},
});

export const name = style({
	fontSize: '12vw',
	fontWeight: 'bold',
	'@media': {
		[desktop]: {
			fontSize: em(size(9)),
			lineHeight: 'normal',
		},
	},
});

export const role = style({
	fontSize: '10vw',
	fontWeight: 'bold',
	'@media': {
		[desktop]: {
			fontSize: em(size(6)),
			lineHeight: 'normal',
		},
	},
});

export const headerContactsWrapper = style({
	alignItems: 'center',
	display: 'flex',
	fontSize: em(size(4)),
	textTransform: 'uppercase',
});

globalStyle(`${headerContactsWrapper} figure`, {
	alignItems: 'center',
	display: 'flex',
});

export const headerContacts = style({
	alignItems: 'end',
	display: 'grid',
	gap: em(size(2)),
	gridTemplateColumns: '1fr 1fr',
	height: '100%',
	lineHeight: 'normal',
	'@media': {
		// Two contacts only fit side by side with the full content width
		'(max-width: 680px)': {
			gap: 0,
			gridTemplateColumns: '1fr',
		},
	},
});

globalStyle(`${headerContacts} a`, {
	display: 'block',
	padding: padding(em(size(2)), 0),
	textDecoration: 'none',
});

globalStyle(`${headerContacts} a:hover`, {
	textDecoration: 'underline',
});

globalStyle(`${headerContacts} svg`, {
	fill: color,
	marginRight: em(size(2)),
	width: em(size(6)),
});

export const headerAbout = style({
	marginTop: em(size(5)),
	textAlign: 'justify',
	'@media': {
		[desktop]: {
			gridColumn: '1 / 3',
		},
	},
});

// Content

export const contentWrapper = style({
	columnGap: em(size(8)),
	display: 'grid',
	gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
	maxWidth: contentMaxWidth,
	padding: '4px',
	width: '100%',
	'@media': {
		[mobile]: {
			gridTemplateColumns: 'minmax(0, 1fr)',
		},
	},
});

const fullWidth: StyleRule = {
	gridColumn: '1 / -1',
};

// The titles are out of the flow, each section leaves the space of its own
const sectionTitle: StyleRule = {
	fontSize: em(size(6)),
	left: 0,
	position: 'absolute',
	top: 0,
};

export const listTitle = style({
	...sectionTitle,
	fontWeight: 'normal',
});

// Skills

export const skillsTitle = style({
	...sectionTitle,
	fontWeight: 600,
	lineHeight: 'normal',
	'@media': {
		[desktop]: {
			top: '50%',
			transform: 'translateY(-50%)',
		},
		[mobile]: {
			fontSize: em(size(5)),
		},
	},
});

// Used by the inline style of the graph
export const contentSkillsGraphSize = em(size(85));

export const contentSkills = style({
	...fullWidth,
	display: 'flex',
	justifyContent: 'flex-end',
	margin: `${em(size(8))} 0`,
	position: 'relative',
	'@media': {
		[mobile]: {
			paddingTop: em(size(10)),
		},
	},
});

export const graphPeaceStroke = style({
	stroke: color,
});

export const skillsZone = style({
	display: 'flex',
	flexDirection: 'column',
	fontWeight: 600,
	justifyContent: 'space-between',
	lineHeight: 'normal',
});

// Lists

const listItemHeight = size(32);
const listItemGap = size(4);

// Title on top, then "see recent", the list and "see previous"
const contentList: StyleRule = {
	display: 'grid',
	gridTemplateRows: `${em(size(4))} auto ${em(size(4))}`,
	margin: `${em(size(8))} 0`,
	paddingTop: em(size(12)),
	position: 'relative',
	rowGap: em(listItemGap),
	'@media': {
		[print]: {
			gridTemplateRows: 'auto',
		},
	},
};

const list: StyleRule = {
	...scrollbar,
	cursor: 'pointer',
	display: 'flex',
	flexDirection: 'column',
	gridRowStart: 2,
	maxHeight: em(size(125)),
	overflow: 'auto',
	scrollSnapType: 'y mandatory',
	width: '100%',
	'@media': {
		[print]: {
			maxHeight: 'none',
			overflow: 'visible',
			padding: padding(em(size(4)), 0),
		},
	},
};

const listItem: StyleRule = {
	border: line,
	borderRadius,
	breakInside: 'avoid',
	display: 'flex',
	flexWrap: 'wrap',
	justifyContent: 'space-between',
	marginBottom: em(listItemGap),
	padding: em(size(4)),
	scrollMarginTop: '2px',
	scrollSnapAlign: 'start',
};

export const seeMoreButton = style({
	backgroundColor: 'transparent',
	border: 'none',
	cursor: 'pointer',
	fontFamily: 'inherit',
	fontSize: 'inherit',
	width: '100%',
	'@media': {
		[print]: {
			display: 'none',
		},
	},
});

// Projects

export const contentProjects = style({
	...contentList,
	...fullWidth,
});

export const projectsList = style({
	...list,
	maxHeight: em(listItemHeight * 5),
});

export const projectItem = style({
	...listItem,
	'@media': {
		[mobile]: {
			minHeight: em(size(50)),
		},
	},
});

globalStyle(`${projectItem} > details`, {
	width: '100%',
});

globalStyle(`${projectItem} summary`, {
	alignItems: 'center',
	display: 'flex',
	justifyContent: 'space-between',
	minHeight: em(size(10)),
	'@media': {
		[mobile]: {
			flexWrap: 'wrap',
		},
	},
});

globalStyle(`${projectItem} b`, {
	fontSize: em(1.6),
	marginRight: em(1.2),
	'@media': {
		[mobile]: {
			marginBottom: em(size(1)),
			marginRight: 0,
		},
	},
});

globalStyle(`${projectItem} > details[open] b::before`, {
	content: '" ▼"',
});

globalStyle(`${projectItem} > details:not([open]) b::before`, {
	content: '" ►"',
});

export const projectCategories = style({
	...scrollbar,
	alignSelf: 'flex-end',
	display: 'flex',
	fontSize: em(size(4)),
	lineHeight: 'normal',
	marginTop: em(0.8),
	overflow: 'auto',
	paddingBottom: em(size(2)),
	'@media': {
		[print]: {
			flexWrap: 'wrap',
		},
	},
});

// The dt is the name of the category, it stays closed until the mouse is over it
globalStyle(`${projectCategories} dt`, {
	border: line,
	borderRadius: `${borderRadius} 0 0 ${borderRadius}`,
	borderRight: 'none',
	maxHeight: em(size(10)),
	maxWidth: 0,
	overflow: 'hidden',
	padding: `${em(size(2))} 0 ${em(size(2))} ${em(size(3))}`,
	transitionDuration: '.5s, .6s',
	transitionProperty: 'max-width, padding-right',
	transitionTimingFunction: 'ease-in-out',
	'@media': {
		[print]: {
			display: 'none',
		},
	},
});

globalStyle(`${projectCategories} dt.active`, {
	maxWidth: '100%',
	overflow: 'initial',
	paddingRight: em(size(3)),
});

globalStyle(`${projectCategories} dd`, {
	border: line,
	borderLeft: 'none',
	borderRadius: `0 ${borderRadius} ${borderRadius} 0`,
	marginRight: em(size(3)),
	maxHeight: em(size(10)),
	padding: `${em(size(2))} ${em(size(3))} ${em(size(2))} 0`,
	whiteSpace: 'nowrap',
	'@media': {
		[print]: {
			border: line,
			borderRadius,
			marginBottom: em(size(4)),
			maxHeight: 'none',
			padding: em(size(3)),
		},
	},
});

// Experiences

// Used by the inline style of the images
export const experienceImageSize = em(size(21));

export const contentExperiences = style(contentList);

export const experiencesList = style(list);

export const experiencesItem = style({
	...listItem,
	alignItems: 'center',
	flexWrap: 'nowrap',
	selectors: {
		'&:not(.open)': {
			minHeight: em(listItemHeight),
		},
	},
});

globalStyle(`${experiencesItem} > details`, {
	display: 'list-item',
	listStyle: 'inside disclosure-closed',
	width: '100%',
});

globalStyle(`${experiencesItem} summary`, {
	display: 'inline-flex',
	flexDirection: 'column',
	minHeight: experienceImageSize,
});

globalStyle(`${experiencesItem} summary > time`, {
	fontSize: em(size(4)),
});

globalStyle(`${experiencesItem} b`, {
	marginBottom: em(size(1)),
	width: '100%',
});

globalStyle(`${experiencesItem} > details > ol`, {
	marginLeft: '17px',
});

globalStyle(`${experiencesItem} > details > ol > li`, {
	display: 'flex',
	flexWrap: 'wrap',
	justifyContent: 'space-between',
	marginTop: em(size(4)),
});

globalStyle(`${experiencesItem} > picture`, {
	flexShrink: 0,
	marginRight: em(size(3)),
	maxHeight: experienceImageSize,
	order: -1,
	width: experienceImageSize,
});

globalStyle(`${experiencesItem} > details[open] ~ picture`, {
	alignSelf: 'flex-start',
});

// Academic

export const contentAcademic = style(contentList);

export const academicList = style(list);

export const academicItem = style({
	...listItem,
	minHeight: em(listItemHeight),
});

globalStyle(`${academicItem} p`, {
	width: '100%',
});

globalStyle(`${academicItem} > span`, {
	alignSelf: 'flex-end',
});

// The dates of experiences and courses: "From" is muted, the month isn't
globalStyle(`${experiencesItem} li span, ${academicItem} > span`, {
	color: mutedColor,
	fontSize: em(size(3)),
});

globalStyle(`${experiencesItem} span > time, ${academicItem} span > time`, {
	color,
	fontSize: em(size(6)),
});

// Articles

// Used by the inline style of the images
export const articleImageSize = em(size(65));

export const contentArticles = style(fullWidth);

export const articlesList = style({
	...scrollbar,
	display: 'flex',
	justifyContent: 'space-between',
	overflowX: 'auto',
	scrollSnapType: 'x mandatory',
	'@media': {
		[mobile]: {
			flexWrap: 'wrap',
			justifyContent: 'center',
			marginBottom: em(size(12)),
		},
	},
});

export const articlesItem = style({
	flexShrink: 0,
	marginRight: em(size(4)),
	scrollSnapAlign: 'start',
	width: articleImageSize,
});

globalStyle(`${articlesItem} > a`, {
	textDecoration: 'none',
});

globalStyle(`${articlesItem} > a > article`, {
	display: 'flex',
	flexWrap: 'wrap',
	justifyContent: 'space-between',
});

globalStyle(`${articlesItem} img`, {
	height: articleImageSize,
});

globalStyle(`${articlesItem} figcaption`, {
	fontSize: em(size(4)),
});

globalStyle(`${articlesItem} i, ${articlesItem} time`, {
	fontSize: em(size(3)),
});
