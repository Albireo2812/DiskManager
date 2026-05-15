import type { HttpContext } from '@adonisjs/core/http'
import Artist from '#models/artist'
import { artistValidator } from '#validators/artist_validator'

export default class ArtistsController {
  async newArtist({ request, response }: HttpContext) {
    console.log('Dans artistsController - newArtist')
    const payload = await request.validateUsing(artistValidator)

    const artist = await Artist.create({
      fullName: payload.fullName,
      biography: payload.biography,
      nationality: payload.nationality,
    })

    return response.created({ message: 'Artiste créé avec succès', artist })
  }

  async getArtists({ response }: HttpContext) {
    const artists = await Artist.all()
    return response.ok(artists)
  }

  async updateArtist({ request, response, params }: HttpContext) {
    const artist = await Artist.findOrFail(params.id)
    const payload = await request.validateUsing(artistValidator)

    artist.fullName = payload.fullName
    artist.biography = payload.biography
    artist.nationality = payload.nationality

    return response.ok(await artist.save())
  }

  async deleteArtist({ response, params }: HttpContext) {
    const artist = await Artist.findOrFail(params.id)
    await artist.delete()
    return response.ok({ message: 'Artiste supprimé avec succès' })
  }
}
