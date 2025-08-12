import {h, markRaw} from "vue";

import CodeTagsIcon from "vue-material-design-icons/CodeTags.vue";
import MouseRightClickIcon from "vue-material-design-icons/MouseRightClick.vue";
import FileTreeOutlineIcon from "vue-material-design-icons/FileTreeOutline.vue";
import FileDocumentIcon from "vue-material-design-icons/FileDocument.vue";
import DotsSquareIcon from "vue-material-design-icons/DotsSquare.vue";
import BallotOutlineIcon from "vue-material-design-icons/BallotOutline.vue";

import EditorSidebarWrapper from "../../../components/inputs/EditorSidebarWrapper.vue";
import EditorWrapper from "../../../components/inputs/EditorWrapper.vue";
import NoCodeWrapper from "../../../components/code/NoCodeWrapper.vue";
import LowCodeEditorWrapper from "../../../components/inputs/LowCodeEditorWrapper.vue";
import PluginDocumentationWrapper from "../../../components/plugins/PluginDocumentationWrapper.vue";
import BlueprintsWrapper from "../../../components/flows/blueprints/BlueprintsWrapper.vue";

const DEFAULT_TABS = ["code", "doc"];
const STORAGE_KEY = "flow-default-tabs";

function getDefaultActiveTabs(): string[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return DEFAULT_TABS;
}

function setCustomDefaultTabs(tabs: string[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs));
}

function resetDefaultTabs(): void {
    localStorage.removeItem(STORAGE_KEY);
}

export const DEFAULT_ACTIVE_TABS = getDefaultActiveTabs();
export {setCustomDefaultTabs, resetDefaultTabs, DEFAULT_TABS, getDefaultActiveTabs}

export const EDITOR_ELEMENTS = [
    {
        button: {
            icon: markRaw(CodeTagsIcon),
            label: "Flow Code"
        },
        value: "code",
        component: () => h(EditorWrapper, {path: "Flow.yaml", name: "Flow.yaml"}),
    },
    {
        button: {
            icon: markRaw(MouseRightClickIcon),
            label: "No-code"
        },
        value: "nocode",
        component: markRaw(NoCodeWrapper),
    },
    {
        button: {
            icon: markRaw(FileTreeOutlineIcon),
            label: "Topology"
        },
        value: "topology",
        component: markRaw(LowCodeEditorWrapper),
    },
    {
        button: {
            icon: markRaw(FileDocumentIcon),
            label: "Documentation"
        },
        value: "doc",
        component: markRaw(PluginDocumentationWrapper),
    },
    {
        button: {
            icon: markRaw(DotsSquareIcon),
            label: "Files"
        },
        value: "files",
        component: markRaw(EditorSidebarWrapper),
    },
    {
        button: {
            icon: markRaw(BallotOutlineIcon),
            label: "Blueprints"
        },
        value: "blueprints",
        component: markRaw(BlueprintsWrapper),
    }
]