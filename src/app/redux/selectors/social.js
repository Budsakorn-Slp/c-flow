
export function getAllSocial(state) {
    let socials = state.allSocial;
    return socials;
}
export function getAllSocialAdmin(state) {
    console.log('state', state);
    let socials = state.allSocialAdmin;
    return socials;
}
export function getSocialByID(state) {
    console.log('state', state);
    let socials = state.socialByID;
    return socials;
}
