async function a() {
    let dir = await window.showDirectoryPicker()
}

function test_callback() {
    alert("Hello World")
}
 
let steps = {
    source: {
        title: "Source Repository",
        description: "Select a GitHub repository to sync from",
        
        type: "url",
        placeholder: "repository link...",
        save_as: "source_url"
    },

    directory: {
        title: "Mods Folder",
        description: "Select a folder to synchronise to",

        type: "dir",
        placeholder: "mods folder directory...",
        save_as: "sync_dir",

        requires: ["source"],
    },

    actions: {
        title: "Actions",
        description: "You're all set. You can verify or synchronise your mods below.",

        type: "buttons",
        data: [
            {
                text: "Verify Files",
                callback: test_callback,

                additional_classes: ["button-secondary"]
            },
            {
                text: "Sync Now",
                callback: test_callback
            }
        ],

        requires: ["source", "directory"]
    }
}

// Runtime
{
    // Initialise steps
    for (let [id, step] of entries(steps)) {
        if (step.save_as) {
            step.value = localStorage.getItem(step.save_as)
        }
    }
}