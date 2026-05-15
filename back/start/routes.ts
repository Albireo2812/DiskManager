/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import ArtistsController from '#controllers/artists_controller'
import AlbumsController from '#controllers/albums_controller'

import router from '@adonisjs/core/services/router'

router.post('/api/artists', [ArtistsController, 'newArtist'])
router.get('/api/artists', [ArtistsController, 'getArtists'])
router.put('/api/artists/:id', [ArtistsController, 'updateArtist'])
router.delete('/api/artists/:id', [ArtistsController, 'deleteArtist'])

router.post('/api/albums', [AlbumsController, 'newAlbum'])
