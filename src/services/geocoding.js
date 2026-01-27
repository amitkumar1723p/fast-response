

export const getAddressFromCoords = async (lat, lng) => {
    const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBCL1YSGdoJrvFfOqWso1fyQUcaYVm6qMw`
    );

    const data = await res.json();

    const result = data.results[0];
    const components = result?.address_components || "";

    // helper function
    const getComponent = (type) =>
        components?.find(c => c?.types?.includes(type))?.long_name || "";

    return {
        plot: getComponent("premise") || getComponent("street_number"),
        street: getComponent("route"),
        sector: getComponent("sublocality_level_1"),
        locality: getComponent("sublocality") || getComponent("neighborhood"),
        city: getComponent("locality"),
        state: getComponent("administrative_area_level_1"),
        pincode: getComponent("postal_code"),
        country: getComponent("country"),
        fullAddress: result.formatted_address,
    };
};
