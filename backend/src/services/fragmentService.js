import supabase from "../config/supabaseCliente.js";

/*
 La librería de supabase devuelve un array con un objeto con los datos
*/

export async function createFragment(fragmentData) {
    if (!fragmentData.text) {
        throw new Error("The fragment parameter: text is required");
    }

    const lastFragment = await supabase.from("fragments")
        .select("number")
        .order("number", { ascending: false })
        .limit(1);

    const nextNumber = lastFragment.data && lastFragment.data.length > 0
        ? lastFragment.data[0].number + 1
        : 1;

    const response = await supabase.from("fragments")
        .insert({
            number: nextNumber,
            text: fragmentData.text
        })
        .select();

    if (response.error) {
        throw new Error(response.error.message);
    }

    return response.data;
}

export async function getAllFragments() {
    const response = await supabase.from("fragments").select("*");

    if (response.error) {
        throw new Error(response.error.message);
    }

    return response.data;
}

export async function getFragmentById(id) {
    const response = await supabase.from("fragments")
        .select()
        .eq("id", id)
        .single();

    if (response.error) {
        throw new Error(response.error.message);
    }

    return response.data;
}

export async function updateFragment(id, fragmentData) {
    const fields = {};
    if (fragmentData.text !== undefined) fields.text = fragmentData.text;

    if (Object.keys(fields).length === 0) {
        throw new Error("At least one field is required to update: text");
    }

    const response = await supabase.from("fragments")
        .update(fields)
        .eq("id", id)
        .select()
        .single();

    if (response.error) {
        throw new Error(response.error.message);
    }

    return response.data;
}

export async function deleteFragment(id) {
    await supabase.from("song_fragments").delete().eq("fragment_id", id);

    const response = await supabase.from("fragments").delete().eq("id", id);

    if (response.error) {
        throw new Error(response.error.message);
    }

    return { success: true, message: "Fragment deleted successfully" };
}

export async function getFragmentsBySongId(songId) {

    const relationResponse = await supabase.from("song_fragments")
        .select("fragment_id")
        .eq("song_id", songId);

    if (relationResponse.error) {
        throw new Error(relationResponse.error.message);
    }

    if (!relationResponse.data || relationResponse.data.length === 0) {
        return [];
    }

    const fragmentIds = relationResponse.data.map(r => r.fragment_id);

    // Obtener los fragmentos completos
    const fragmentsResponse = await supabase.from("fragments")
        .select("*")
        .in("id", fragmentIds);

    if (fragmentsResponse.error) {
        throw new Error(fragmentsResponse.error.message);
    }

    return fragmentsResponse.data;
}

export async function addFragmentToSong(songId, fragmentId) {
    const songCheck = await supabase.from("songs")
        .select("id")
        .eq("id", songId)
        .single();

    if (songCheck.error) {
        throw new Error("Song not found");
    }


    const fragmentCheck = await supabase.from("fragments")
        .select("id")
        .eq("id", fragmentId)
        .single();

    if (fragmentCheck.error) {
        throw new Error("Fragment not found");
    }


    const existingRelation = await supabase.from("song_fragments")
        .select()
        .eq("song_id", songId)
        .eq("fragment_id", fragmentId)
        .single();

    if (existingRelation.data) {
        throw new Error("Fragment is already linked to this song");
    }

    const response = await supabase.from("song_fragments")
        .insert({
            song_id: songId,
            fragment_id: fragmentId
        })
        .select();

    if (response.error) {
        throw new Error(response.error.message);
    }

    return { success: true, message: "Fragment added to song successfully" };
}

export async function removeFragmentFromSong(songId, fragmentId) {
    const response = await supabase.from("song_fragments")
        .delete()
        .eq("song_id", songId)
        .eq("fragment_id", fragmentId);

    if (response.error) {
        throw new Error(response.error.message);
    }

    return { success: true, message: "Fragment removed from song successfully" };
}
