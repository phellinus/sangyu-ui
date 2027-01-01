import { DUOTONE_ICONS } from './duotone-icons';
import { FILLED_ICONS } from './filled-icons';
import SyAimIcon from './aim.vue';
import SyAllApplication from './all-application.vue';
import SyArchive from './archive.vue';
import SyArrowDown from './arrow-down.vue';
import SyArrowLeftDown from './arrow-left-down.vue';
import SyArrowLeftUp from './arrow-left-up.vue';
import SyArrowLeft from './arrow-left.vue';
import SyArrowRightDown from './arrow-right-down.vue';
import SyArrowRightUp from './arrow-right-up.vue';
import SyArrowRight from './arrow-right.vue';
import SyArrowUp from './arrow-up.vue';
import SyBell from './bell.vue';
import SyBill from './bill.vue';
import SyBookMark from './book-mark.vue';
import SyBookmarkOne from './bookmark-one.vue';
import SyCalendar from './calendar.vue';
import SyCamera from './camera.vue';
import SyChartBar from './chart-bar.vue';
import SyChartLine from './chart-line.vue';
import SyChartPie from './chart-pie.vue';
import SyCheckOne from './check-one.vue';
import SyCheckSmall from './check-small.vue';
import SyCheck from './check.vue';
import SyClipboard from './clipboard.vue';
import SyClock from './clock.vue';
import SyCloseOne from './close-one.vue';
import SyCloseSmall from './close-small.vue';
import SyClose from './close.vue';
import SyConfig from './config.vue';
import SyCopy from './copy.vue';
import SyDatabase from './database.vue';
import SyDeleteTwo from './delete-two.vue';
import SyDislikeTwo from './dislike-two.vue';
import SyDislike from './dislike.vue';
import SyDownload from './download.vue';
import SyEdit from './edit.vue';
import SyEqualizer from './equalizer.vue';
import SyFemale from './female.vue';
import SyFile from './file.vue';
import SyFilter from './filter.vue';
import SyFolder from './folder.vue';
import SyGlobe from './globe.vue';
import SyHamburgerButton from './hamburger-button.vue';
import SyHeadphones from './headphones.vue';
import SyHome from './home.vue';
import SyHourglassFull from './hourglass-full.vue';
import SyHourglassNull from './hourglass-null.vue';
import SyInbox from './inbox.vue';
import SyLayoutGrid from './layout-grid.vue';
import SyLightning from './lightning.vue';
import SyLike from './like.vue';
import SyLink from './link.vue';
import SyList from './list.vue';
import SyLoadingFour from './loading-four.vue';
import SyLoading from './loading.vue';
import SyLock from './lock.vue';
import SyMail from './mail.vue';
import SyMale from './male.vue';
import SyMapPin from './map-pin.vue';
import SyMaximize from './maximize.vue';
import SyMessageCircle from './message-circle.vue';
import SyMicrophone from './microphone.vue';
import SyMinimize from './minimize.vue';
import SyMinus from './minus.vue';
import SyMonitor from './monitor.vue';
import SyMoon from './moon.vue';
import SyMoreApp from './more-app.vue';
import SyMoreOne from './more-one.vue';
import SyMoreTwo from './more-two.vue';
import SyMore from './more.vue';
import SyMusicNote from './music-note.vue';
import SyPanelLeft from './panel-left.vue';
import SyPaperclip from './paperclip.vue';
import SyPause from './pause.vue';
import SyPic from './pic.vue';
import SyPlay from './play.vue';
import SyPlus from './plus.vue';
import SyPower from './power.vue';
import SyPreviewCloseOne from './preview-close-one.vue';
import SyPreviewClose from './preview-close.vue';
import SyPreviewOpen from './preview-open.vue';
import SyPrinter from './printer.vue';
import SyRadar from './radar.vue';
import SyRedo from './redo.vue';
import SyRefresh from './refresh.vue';
import SyRss from './rss.vue';
import SySaveOne from './save-one.vue';
import SySave from './save.vue';
import SySearch from './search.vue';
import SySend from './send.vue';
import SySettingConfig from './setting-config.vue';
import SySettingOne from './setting-one.vue';
import SySettingThree from './setting-three.vue';
import SySettingTwo from './setting-two.vue';
import SySetting from './setting.vue';
import SyShareThree from './share-three.vue';
import SyShare from './share.vue';
import SySkipBack from './skip-back.vue';
import SySkipForward from './skip-forward.vue';
import SySleep from './sleep.vue';
import SySort from './sort.vue';
import SyStop from './stop.vue';
import SySun from './sun.vue';
import SySystem from './system.vue';
import SyTableGrid from './table-grid.vue';
import SyTagOne from './tag-one.vue';
import SyTag from './tag.vue';
import SyTips from './tips.vue';
import SyTool from './tool.vue';
import SyTranslate from './translate.vue';
import SyUndo from './undo.vue';
import SyUnlike from './unlike.vue';
import SyUpload from './upload.vue';
import SyUser from './user.vue';
import SyUsers from './users.vue';
import SyVolumeHigh from './volume-high.vue';
import SyVolumeOff from './volume-off.vue';
import SyWaterfallsH from './waterfalls-h.vue';
import SyWaterfallsV from './waterfalls-v.vue';
import SyZoomIn from './zoom-in.vue';
import SyZoomOut from './zoom-out.vue';

/** 保存图标注册名与组件的对应关系 */
export const builtInIcons = {
	aim: SyAimIcon,
	'all-application': SyAllApplication,
	archive: SyArchive,
	'arrow-down': SyArrowDown,
	'arrow-left-down': SyArrowLeftDown,
	'arrow-left-up': SyArrowLeftUp,
	'arrow-left': SyArrowLeft,
	'arrow-right-down': SyArrowRightDown,
	'arrow-right-up': SyArrowRightUp,
	'arrow-right': SyArrowRight,
	'arrow-up': SyArrowUp,
	bell: SyBell,
	bill: SyBill,
	'book-mark': SyBookMark,
	'bookmark-one': SyBookmarkOne,
	calendar: SyCalendar,
	camera: SyCamera,
	'chart-bar': SyChartBar,
	'chart-line': SyChartLine,
	'chart-pie': SyChartPie,
	'check-one': SyCheckOne,
	'check-small': SyCheckSmall,
	check: SyCheck,
	clipboard: SyClipboard,
	clock: SyClock,
	'close-one': SyCloseOne,
	'close-small': SyCloseSmall,
	close: SyClose,
	config: SyConfig,
	copy: SyCopy,
	database: SyDatabase,
	'delete-two': SyDeleteTwo,
	'dislike-two': SyDislikeTwo,
	dislike: SyDislike,
	download: SyDownload,
	edit: SyEdit,
	equalizer: SyEqualizer,
	female: SyFemale,
	file: SyFile,
	filter: SyFilter,
	folder: SyFolder,
	globe: SyGlobe,
	'hamburger-button': SyHamburgerButton,
	headphones: SyHeadphones,
	home: SyHome,
	'hourglass-full': SyHourglassFull,
	'hourglass-null': SyHourglassNull,
	inbox: SyInbox,
	'layout-grid': SyLayoutGrid,
	lightning: SyLightning,
	like: SyLike,
	link: SyLink,
	list: SyList,
	'loading-four': SyLoadingFour,
	loading: SyLoading,
	lock: SyLock,
	mail: SyMail,
	male: SyMale,
	'map-pin': SyMapPin,
	maximize: SyMaximize,
	'message-circle': SyMessageCircle,
	microphone: SyMicrophone,
	minimize: SyMinimize,
	minus: SyMinus,
	monitor: SyMonitor,
	moon: SyMoon,
	'more-app': SyMoreApp,
	'more-one': SyMoreOne,
	'more-two': SyMoreTwo,
	more: SyMore,
	'music-note': SyMusicNote,
	'panel-left': SyPanelLeft,
	paperclip: SyPaperclip,
	pause: SyPause,
	pic: SyPic,
	play: SyPlay,
	plus: SyPlus,
	power: SyPower,
	'preview-close-one': SyPreviewCloseOne,
	'preview-close': SyPreviewClose,
	'preview-open': SyPreviewOpen,
	printer: SyPrinter,
	radar: SyRadar,
	redo: SyRedo,
	refresh: SyRefresh,
	rss: SyRss,
	'save-one': SySaveOne,
	save: SySave,
	search: SySearch,
	send: SySend,
	'setting-config': SySettingConfig,
	'setting-one': SySettingOne,
	'setting-three': SySettingThree,
	'setting-two': SySettingTwo,
	setting: SySetting,
	'share-three': SyShareThree,
	share: SyShare,
	'skip-back': SySkipBack,
	'skip-forward': SySkipForward,
	sleep: SySleep,
	sort: SySort,
	stop: SyStop,
	sun: SySun,
	system: SySystem,
	'table-grid': SyTableGrid,
	'tag-one': SyTagOne,
	tag: SyTag,
	tips: SyTips,
	tool: SyTool,
	translate: SyTranslate,
	undo: SyUndo,
	unlike: SyUnlike,
	upload: SyUpload,
	user: SyUser,
	users: SyUsers,
	'volume-high': SyVolumeHigh,
	'volume-off': SyVolumeOff,
	'waterfalls-h': SyWaterfallsH,
	'waterfalls-v': SyWaterfallsV,
	'zoom-in': SyZoomIn,
	'zoom-out': SyZoomOut,
	...FILLED_ICONS,
	...DUOTONE_ICONS,
};

export {
	SyAimIcon,
	SyAllApplication,
	SyArchive,
	SyArrowDown,
	SyArrowLeftDown,
	SyArrowLeftUp,
	SyArrowLeft,
	SyArrowRightDown,
	SyArrowRightUp,
	SyArrowRight,
	SyArrowUp,
	SyBell,
	SyBill,
	SyBookMark,
	SyBookmarkOne,
	SyCalendar,
	SyCamera,
	SyChartBar,
	SyChartLine,
	SyChartPie,
	SyCheckOne,
	SyCheckSmall,
	SyCheck,
	SyClipboard,
	SyClock,
	SyCloseOne,
	SyCloseSmall,
	SyClose,
	SyConfig,
	SyCopy,
	SyDatabase,
	SyDeleteTwo,
	SyDislikeTwo,
	SyDislike,
	SyDownload,
	SyEdit,
	SyEqualizer,
	SyFemale,
	SyFile,
	SyFilter,
	SyFolder,
	SyGlobe,
	SyHamburgerButton,
	SyHeadphones,
	SyHome,
	SyHourglassFull,
	SyHourglassNull,
	SyInbox,
	SyLayoutGrid,
	SyLightning,
	SyLike,
	SyLink,
	SyList,
	SyLoadingFour,
	SyLoading,
	SyLock,
	SyMail,
	SyMale,
	SyMapPin,
	SyMaximize,
	SyMessageCircle,
	SyMicrophone,
	SyMinimize,
	SyMinus,
	SyMonitor,
	SyMoon,
	SyMoreApp,
	SyMoreOne,
	SyMoreTwo,
	SyMore,
	SyMusicNote,
	SyPanelLeft,
	SyPaperclip,
	SyPause,
	SyPic,
	SyPlay,
	SyPlus,
	SyPower,
	SyPreviewCloseOne,
	SyPreviewClose,
	SyPreviewOpen,
	SyPrinter,
	SyRadar,
	SyRedo,
	SyRefresh,
	SyRss,
	SySaveOne,
	SySave,
	SySearch,
	SySend,
	SySettingConfig,
	SySettingOne,
	SySettingThree,
	SySettingTwo,
	SySetting,
	SyShareThree,
	SyShare,
	SySkipBack,
	SySkipForward,
	SySleep,
	SySort,
	SyStop,
	SySun,
	SySystem,
	SyTableGrid,
	SyTagOne,
	SyTag,
	SyTips,
	SyTool,
	SyTranslate,
	SyUndo,
	SyUnlike,
	SyUpload,
	SyUser,
	SyUsers,
	SyVolumeHigh,
	SyVolumeOff,
	SyWaterfallsH,
	SyWaterfallsV,
	SyZoomIn,
	SyZoomOut,
};
