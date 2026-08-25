export const telegramUpdateTypes = [
  'message',
  'edited_message',
  'channel_post',
  'edited_channel_post',
  'business_connection',
  'business_message',
  'edited_business_message',
  'deleted_business_messages',
  'guest_message',
  'message_reaction',
  'message_reaction_count',
  'inline_query',
  'chosen_inline_result',
  'callback_query',
  'shipping_query',
  'pre_checkout_query',
  'purchased_paid_media',
  'poll',
  'poll_answer',
  'my_chat_member',
  'chat_member',
  'chat_join_request',
  'chat_boost',
  'removed_chat_boost',
  'managed_bot',
  'subscription',
  'stopped_message_generation',
] as const;

export const telegramMethods = [
  'getUpdates', 'setWebhook', 'deleteWebhook', 'getWebhookInfo', 'getMe', 'logOut', 'close',
  'sendMessage', 'forwardMessage', 'forwardMessages', 'copyMessage', 'copyMessages', 'sendPhoto', 'sendLivePhoto',
  'sendAudio', 'sendDocument', 'sendVideo', 'sendAnimation', 'sendVoice', 'sendVideoNote', 'sendPaidMedia',
  'sendMediaGroup', 'sendLocation', 'sendVenue', 'sendContact', 'sendPoll', 'sendChecklist', 'sendDice',
  'sendMessageDraft', 'sendChatAction', 'setMessageReaction', 'getUserProfilePhotos', 'getUserProfileAudios',
  'setUserEmojiStatus', 'getFile', 'banChatMember', 'unbanChatMember', 'restrictChatMember', 'promoteChatMember',
  'setChatAdministratorCustomTitle', 'setChatMemberTag', 'banChatSenderChat', 'unbanChatSenderChat',
  'setChatPermissions', 'exportChatInviteLink', 'createChatInviteLink', 'editChatInviteLink',
  'createChatSubscriptionInviteLink', 'editChatSubscriptionInviteLink', 'revokeChatInviteLink',
  'approveChatJoinRequest', 'declineChatJoinRequest', 'answerChatJoinRequestQuery', 'sendChatJoinRequestWebApp',
  'setChatPhoto', 'deleteChatPhoto', 'setChatTitle', 'setChatDescription', 'pinChatMessage', 'unpinChatMessage',
  'unpinAllChatMessages', 'leaveChat', 'getChat', 'getChatAdministrators', 'getChatMemberCount', 'getChatMember',
  'getUserPersonalChatMessages', 'setChatStickerSet', 'deleteChatStickerSet', 'getForumTopicIconStickers',
  'createForumTopic', 'editForumTopic', 'closeForumTopic', 'reopenForumTopic', 'deleteForumTopic',
  'unpinAllForumTopicMessages', 'editGeneralForumTopic', 'closeGeneralForumTopic', 'reopenGeneralForumTopic',
  'hideGeneralForumTopic', 'unhideGeneralForumTopic', 'unpinAllGeneralForumTopicMessages', 'answerCallbackQuery',
  'answerGuestQuery', 'getUserChatBoosts', 'getBusinessConnection', 'getManagedBotToken', 'replaceManagedBotToken',
  'getManagedBotAccessSettings', 'setManagedBotAccessSettings', 'setMyCommands', 'deleteMyCommands', 'getMyCommands',
  'setMyName', 'getMyName', 'setMyDescription', 'getMyDescription', 'setMyShortDescription', 'getMyShortDescription',
  'setMyProfilePhoto', 'removeMyProfilePhoto', 'setChatMenuButton', 'getChatMenuButton',
  'setMyDefaultAdministratorRights', 'getMyDefaultAdministratorRights', 'getAvailableGifts', 'sendGift',
  'giftPremiumSubscription', 'verifyUser', 'verifyChat', 'removeUserVerification', 'removeChatVerification',
  'readBusinessMessage', 'deleteBusinessMessages', 'setBusinessAccountName', 'setBusinessAccountUsername',
  'setBusinessAccountBio', 'setBusinessAccountProfilePhoto', 'removeBusinessAccountProfilePhoto',
  'setBusinessAccountGiftSettings', 'getBusinessAccountStarBalance', 'transferBusinessAccountStars',
  'getBusinessAccountGifts', 'getUserGifts', 'getChatGifts', 'convertGiftToStars', 'upgradeGift', 'transferGift',
  'postStory', 'repostStory', 'editStory', 'deleteStory', 'answerWebAppQuery', 'savePreparedInlineMessage',
  'savePreparedKeyboardButton', 'editMessageText', 'editMessageCaption', 'editMessageMedia',
  'editMessageLiveLocation', 'stopMessageLiveLocation', 'editMessageChecklist', 'editMessageReplyMarkup', 'stopPoll',
  'editEphemeralMessageText', 'editEphemeralMessageMedia', 'editEphemeralMessageCaption',
  'editEphemeralMessageReplyMarkup', 'approveSuggestedPost', 'declineSuggestedPost', 'deleteMessage',
  'deleteMessages', 'deleteEphemeralMessage', 'deleteMessageReaction', 'deleteAllMessageReactions', 'sendSticker',
  'getStickerSet', 'getCustomEmojiStickers', 'uploadStickerFile', 'createNewStickerSet', 'addStickerToSet',
  'setStickerPositionInSet', 'deleteStickerFromSet', 'replaceStickerInSet', 'setStickerEmojiList',
  'setStickerKeywords', 'setStickerMaskPosition', 'setStickerSetTitle', 'setStickerSetThumbnail',
  'setCustomEmojiStickerSetThumbnail', 'deleteStickerSet', 'sendRichMessage', 'sendRichMessageDraft',
  'answerInlineQuery', 'sendInvoice', 'createInvoiceLink', 'answerShippingQuery', 'answerPreCheckoutQuery',
  'getMyStarBalance', 'getStarTransactions', 'refundStarPayment', 'editUserStarSubscription',
  'setPassportDataErrors', 'sendGame', 'setGameScore', 'getGameHighScores',
] as const;

export const runtimeManagedMethods = new Set([
  'getUpdates', 'setWebhook', 'deleteWebhook', 'logOut', 'close',
]);

const messageMethodNames = new Set([
  'sendMessage', 'forwardMessage', 'forwardMessages', 'copyMessage', 'copyMessages', 'sendPhoto', 'sendLivePhoto',
  'sendAudio', 'sendDocument', 'sendVideo', 'sendAnimation', 'sendVoice', 'sendVideoNote', 'sendPaidMedia',
  'sendMediaGroup', 'sendLocation', 'sendVenue', 'sendContact', 'sendPoll', 'sendChecklist', 'sendDice',
  'sendMessageDraft', 'sendChatAction', 'setMessageReaction', 'getUserProfilePhotos', 'getUserProfileAudios',
  'setUserEmojiStatus', 'getFile', 'sendRichMessage', 'sendRichMessageDraft',
]);

const chatMethodPattern = /Chat|ForumTopic/;
const businessAndGiftPattern = /Business|Gift|Star|Verification|Story|ManagedBot|UserPersonal/;
const editAndDeletePattern = /^(edit|delete|stop|approveSuggested|declineSuggested)/;
const stickerPattern = /Sticker|Emoji/;
const paymentPattern = /Invoice|Shipping|Checkout|Passport|Game|Subscription/;

export type MethodGroup = {
  title: string;
  description: string;
  methods: string[];
};

export function groupTelegramMethods(methods: readonly string[] = telegramMethods): MethodGroup[] {
  const groups: MethodGroup[] = [
    { title: 'Delivery & identity', description: 'Update delivery and bot identity.', methods: [] },
    { title: 'Messages & media', description: 'Send, copy, forward, and react to content.', methods: [] },
    { title: 'Chats & members', description: 'Membership, invites, topics, and chat settings.', methods: [] },
    { title: 'Business, gifts & stories', description: 'Business accounts and premium features.', methods: [] },
    { title: 'Editing & moderation', description: 'Edit, stop, approve, or remove existing content.', methods: [] },
    { title: 'Stickers & emoji', description: 'Sticker sets, custom emoji, and uploads.', methods: [] },
    { title: 'Inline, payments & games', description: 'Inline mode, commerce, Passport, and games.', methods: [] },
    { title: 'Bot profile & commands', description: 'Commands, names, descriptions, menus, and rights.', methods: [] },
  ];

  for (const method of methods) {
    let index = 7;
    if (['getUpdates', 'setWebhook', 'deleteWebhook', 'getWebhookInfo', 'getMe', 'logOut', 'close'].includes(method)) index = 0;
    else if (messageMethodNames.has(method)) index = 1;
    else if (stickerPattern.test(method)) index = 5;
    else if (paymentPattern.test(method) || /Inline|WebApp/.test(method)) index = 6;
    else if (businessAndGiftPattern.test(method)) index = 3;
    else if (editAndDeletePattern.test(method)) index = 4;
    else if (chatMethodPattern.test(method) || /Member|Invite|Boost/.test(method)) index = 2;
    groups[index].methods.push(method);
  }

  return groups.filter((group) => group.methods.length > 0);
}

export const updateDescriptions: Record<(typeof telegramUpdateTypes)[number], string> = {
  message: 'A new incoming message of any kind.',
  edited_message: 'A known message was edited.',
  channel_post: 'A new channel post.',
  edited_channel_post: 'A known channel post was edited.',
  business_connection: 'A business connection changed.',
  business_message: 'A message from a connected business account.',
  edited_business_message: 'An edited business-account message.',
  deleted_business_messages: 'Business messages were deleted.',
  guest_message: 'A new message received in guest mode.',
  message_reaction: 'A user changed a message reaction.',
  message_reaction_count: 'Anonymous reaction counts changed.',
  inline_query: 'A new inline query.',
  chosen_inline_result: 'A user selected an inline result.',
  callback_query: 'An inline keyboard button was pressed.',
  shipping_query: 'A shipping query for a flexible invoice.',
  pre_checkout_query: 'A checkout is ready for confirmation.',
  purchased_paid_media: 'A user purchased paid media.',
  poll: 'A poll state changed.',
  poll_answer: 'A non-anonymous poll answer changed.',
  my_chat_member: 'The bot membership status changed.',
  chat_member: 'A chat member status changed.',
  chat_join_request: 'A user requested to join a chat.',
  chat_boost: 'A chat boost was added or changed.',
  removed_chat_boost: 'A chat boost was removed.',
  managed_bot: 'A managed-bot relationship changed.',
  subscription: 'A user payment subscription changed.',
  stopped_message_generation: 'A user stopped message generation.',
};
