import type { HttpContext } from '@adonisjs/core/http'
import Album from '#models/album'
import { albumValidator } from '#validators/album_validator'

export default class AlbumsController {
  async newAlbum({ request, response }: HttpContext) {
    console.log('Dans albumsController - newAlbum')
    const payload = await request.validateUsing(albumValidator)

    const album = await Album.create({
      title: payload.title,
      year: payload.year,
      coverArt: payload.coverArt,
      artistId: payload.artistId,
    })

    return response.created({ message: 'Album créé avec succès', album })
  }

  async getAlbums({ response }: HttpContext) {
    const albums = await Album.all()
    return response.ok(albums)
  }

  async updateAlbum({ request, response, params }: HttpContext) {
    const album = await Album.findOrFail(params.id)
    const payload = await request.validateUsing(albumValidator)

    album.title = payload.title
    album.year = payload.year
    album.coverArt = payload.coverArt
    album.artistId = payload.artistId
    await album.save()

    return response.ok({ message: 'Album modifié avec succès', album })
  }

  async deleteAlbum({ response, params }: HttpContext) {
    const album = await Album.findOrFail(params.id)
    await album.delete()
    return response.ok({ message: 'Album supprimé avec succès' })
  }
}
