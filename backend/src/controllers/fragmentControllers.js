
import * as fragmentService from "../services/fragmentService.js";

export async function createFragmentController(request, response) {
    const fragmentData = request.body;
    
    try {
        const fragment = await fragmentService.createFragment(fragmentData);

        response.status(201).json(fragment);

    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

export async function getAllFragmentsController(request, response) {
    try {
        const fragments = await fragmentService.getAllFragments();

        response.status(200).json(fragments);
    } catch (error) {
        response.status(500).json({error: error.message});
    }
}

export async function getFragmentByIdController(request, response) {
    const { id } = request.params;

    try {
        const fragment = await fragmentService.getFragmentById(id);
        response.status(200).json(fragment);
    } catch (error) {
        response.status(404).json({error: error.message});
    }
}

export async function updateFragmentController(request, response) {
    const { id } = request.params;
    const fragmentData = request.body;

    try {
        const fragment = await fragmentService.updateFragment(id, fragmentData);
        response.status(200).json(fragment);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

export async function deleteFragmentController(request, response) {
    const { id } = request.params;

    try {
        const result = await fragmentService.deleteFragment(id);
        response.status(200).json(result);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

export async function getFragmentsBySongIdController(request, response) {
    const { songId } = request.params;

    try {
        const fragments = await fragmentService.getFragmentsBySongId(songId);
        response.status(200).json(fragments);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

export async function addFragmentToSongController(request, response) {
    const { songId, fragmentId } = request.params;

    try {
        const result = await fragmentService.addFragmentToSong(songId, fragmentId);
        response.status(200).json(result);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

export async function removeFragmentFromSongController(request, response) {
    const { songId, fragmentId } = request.params;

    try {
        const result = await fragmentService.removeFragmentFromSong(songId, fragmentId);
        response.status(200).json(result);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}
