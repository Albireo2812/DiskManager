import vine, { SimpleMessagesProvider } from '@vinejs/vine'

export const albumValidator = vine.compile(
  vine.object({
    title: vine.string().trim(),
    year: vine.number(),
    coverArt: vine.string().nullable(),
    artistId: vine.number(),
  })
)

vine.messagesProvider = new SimpleMessagesProvider({
  required: 'La valeur de {{ field }} est obligatoire',
})
