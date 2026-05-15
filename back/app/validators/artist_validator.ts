import vine, { SimpleMessagesProvider } from '@vinejs/vine'

export const artistValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim(),
    biography: vine.string(),
    nationality: vine.string(),
  })
)

vine.messagesProvider = new SimpleMessagesProvider({
  required: 'La valeur de {{ field }} est obligatoire',
})
