import { Locale } from "discord.js";

const ja = {
	registerDescription: "このスレッドをチャンネル一覧に表示し続けます",
	cancelDescription: "このスレッドを表示し続けるのをやめます",
	listDescription: "表示し続けているスレッドの一覧を見ます",
	helpDescription: "ThreadKeeperの使い方を表示します",

	helpTitle: "ThreadKeeperの使い方",
	helpUsage: "残しておきたいスレッドの中で `/keep` を実行すると、そのスレッドはチャンネル一覧に表示され続けます。",
	helpNote:
		"コマンドを使うことができるのは「スレッドの管理」権限を持つメンバーです。詳しくは https://shikiiro.net/thread-keeper をご覧ください。",

	notThreadTitle: "スレッドの中で実行してください",
	notThreadDescription: "このコマンドはスレッドでのみ使うことができます。",

	limitTitle: "表示し続けるスレッドをこれ以上増やせません",
	limitDescription: (max: number) =>
		`1つのサーバーで表示し続けることができるスレッドは${max}件までです。不要なスレッドで \`/cancel\` を実行してから、もう一度お試しください。`,
	registeredTitle: (name: string) => `「${name}」をチャンネル一覧に表示し続けます`,
	registeredDescription: "表示し続けるのをやめるときは `/cancel` を実行してください。",
	alreadyKeepingTitle: "このスレッドはすでにチャンネル一覧に表示し続けています",

	notKeepingTitle: "このスレッドは表示し続ける対象ではありません",
	notKeepingDescription: "チャンネル一覧に表示し続けるときは `/keep` を実行してください。",
	cancelledTitle: (name: string) => `「${name}」を表示し続けるのをやめました`,
	cancelledDescription: "このスレッドは通常どおり自動でアーカイブされます。",

	emptyListTitle: "表示し続けているスレッドはありません",
	listTitle: "表示し続けているスレッド",

	channelNotFoundTitle: "チャンネルを確認できませんでした",
	channelNotFoundDescription: "Botがこのチャンネルを閲覧できるか、権限を確認してください。",
	guildNotFoundTitle: "サーバーの中で実行してください",
	guildNotFoundDescription: "このコマンドは、Botが参加しているサーバーでのみ使うことができます。",
	missingPermissionTitle: "Botの権限が足りません",
	missingPermissionDescription: "Botに「スレッドの管理」権限があるか確認してください。",
	unknownErrorTitle: "エラーが発生しました",
	unknownErrorDescription: "時間をおいて、もう一度お試しください。",

	durationLockedTitle: "自動アーカイブまでの期間は変更できません",
	durationLockedDescription:
		"チャンネル一覧に表示し続けているスレッドのため、期間を1週間に戻しました。変えるときは、先に `/cancel` を実行してください。",

	archiveLockedTitle: "表示し続けているスレッドはアーカイブできません",
	archiveLockedDescription: "アーカイブを解除しました。アーカイブするときは、先に `/cancel` を実行してください。"
};

// 権限の名前は、英語のDiscordの画面と同じ表記にそろえる
const en: typeof ja = {
	registerDescription: "Keep this thread from being auto-archived",
	cancelDescription: "Stop keeping this thread",
	listDescription: "List the threads being kept",
	helpDescription: "Show how to use ThreadKeeper",

	helpTitle: "How to use ThreadKeeper",
	helpUsage: "Run `/keep` in a thread you want to keep, and it will no longer be auto-archived.",
	helpNote:
		"These commands are available to members with the Manage Threads permission. Learn more at https://shikiiro.net/thread-keeper?lang=en",

	notThreadTitle: "Run this command in a thread",
	notThreadDescription: "This command can only be used in threads.",

	limitTitle: "Can't keep any more threads",
	limitDescription: (max: number) =>
		`A server can keep up to ${max} threads. Stop keeping threads you no longer need with \`/cancel\`, then try again.`,
	registeredTitle: (name: string) => `Now keeping "${name}"`,
	registeredDescription: "This thread will no longer be auto-archived. To stop keeping it, run `/cancel`.",
	alreadyKeepingTitle: "This thread is already being kept",

	notKeepingTitle: "This thread isn't being kept",
	notKeepingDescription: "To start keeping it, run `/keep`.",
	cancelledTitle: (name: string) => `Stopped keeping "${name}"`,
	cancelledDescription: "This thread will be auto-archived as usual.",

	emptyListTitle: "No threads are being kept",
	listTitle: "Kept threads",

	channelNotFoundTitle: "Couldn't access this channel",
	channelNotFoundDescription: "Check that the bot has permission to view this channel.",
	guildNotFoundTitle: "Run this command in a server",
	guildNotFoundDescription: "This command can only be used in servers the bot has joined.",
	missingPermissionTitle: "The bot is missing permissions",
	missingPermissionDescription: "Check that the bot has the Manage Threads permission.",
	unknownErrorTitle: "Something went wrong",
	unknownErrorDescription: "Please try again later.",

	durationLockedTitle: "The auto-archive duration can't be changed",
	durationLockedDescription:
		"This thread is being kept, so the duration was set back to 1 week. To change it, stop keeping it first with `/cancel`.",

	archiveLockedTitle: "Threads being kept can't be archived",
	archiveLockedDescription: "This thread was unarchived. To archive it, stop keeping it first with `/cancel`."
};

// 日本語の利用者には日本語を、それ以外の言語の利用者には英語を返す
export const getMessages = (locale: string) => (locale === Locale.Japanese ? ja : en);
