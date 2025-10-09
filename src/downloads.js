import { apiGet } from './apiUtils.js';

async function getDownloadUrl(config, output, token) {
const accessId = config.accessId;
    const outputsEndpoint = config.baseUrl + "/downloads?accessType=" + config.accessType + "&accessId=" + accessId;
    const res = await apiPost(outputsEndpoint, token, { outputIds: [output.id] });

    if (!res.ok) {
        const text = await res.text();
        console.error("Error retrieving download url: ", res.status, res.statusText);
        console.error(text);
        throw new Error(`Error retrieving download url: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    if (!data.outputs || data.outputs.length === 0) {
        throw new Error("No download URL found for the specified output ID");
    }

    if (data.outputs[0].status != "SUCCESS") {
        throw new Error(`Output status is not SUCCESS: ${data.outputs[0].status}`);
    }

    return data.outputs[0].url;
}

export { getDownloadUrl };