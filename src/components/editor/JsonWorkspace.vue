<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import CodeEditor from '@/components/editor/CodeEditor.vue'
import EditorPane from '@/components/editor/EditorPane.vue'
import EditorToolbar from '@/components/editor/EditorToolbar.vue'
import StatusBar from '@/components/editor/StatusBar.vue'
import { useClipboard } from '@/composables/useClipboard'
import { useFileDrop } from '@/composables/useFileDrop'
import { useJsonFormatter } from '@/composables/useJsonFormatter'
import { downloadTextFile } from '@/utils/file'

const formatter = useJsonFormatter()
const { copied, copy } = useClipboard()
const inputEditor = ref<InstanceType<typeof CodeEditor> | null>(null)

const { isDragging, onDragOver, onDragLeave, onDrop } = useFileDrop((file) =>
  formatter.loadFile(file)
)

const revealError = (): void => {
  const line = formatter.errorLine.value
  if (line) inputEditor.value?.revealLine(line)
}

const runAction = (action: () => boolean): void => {
  if (!action()) revealError()
}

const download = (): void => downloadTextFile('formatted.json', formatter.output.value)
</script>

<template>
  <div
    class="flex flex-col gap-4"
    @keydown.ctrl.enter.prevent="runAction(formatter.format)"
    @keydown.meta.enter.prevent="runAction(formatter.format)"
  >
    <EditorToolbar
      v-model:indent="formatter.indent.value"
      v-model:sort-keys="formatter.sortKeys.value"
      @format="runAction(formatter.format)"
      @minify="runAction(formatter.minify)"
      @sample="formatter.loadSample"
      @clear="formatter.clear"
      @upload="formatter.loadFile"
    />

    <div class="grid gap-4 lg:grid-cols-2">
      <div
        class="relative"
        @dragover.prevent="onDragOver"
        @dragleave="onDragLeave"
        @drop.prevent="onDrop"
      >
        <EditorPane title="Input">
          <CodeEditor
            ref="inputEditor"
            v-model="formatter.input.value"
            label="JSON input"
            placeholder="Paste JSON here, or drag and drop a .json file"
            :error-line="formatter.errorLine.value"
          />
        </EditorPane>
        <div
          v-if="isDragging"
          class="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl border-2 border-dashed border-primary-500 bg-primary-500/10 text-sm font-medium text-primary-700 backdrop-blur-sm dark:text-primary-300"
        >
          Drop your JSON file to load it
        </div>
      </div>

      <EditorPane title="Output">
        <template #actions>
          <BaseButton
            variant="ghost"
            :disabled="!formatter.output.value"
            @click="formatter.useOutputAsInput"
          >
            Use as input
          </BaseButton>
          <BaseButton :disabled="!formatter.output.value" @click="copy(formatter.output.value)">
            {{ copied ? 'Copied!' : 'Copy' }}
          </BaseButton>
          <BaseButton :disabled="!formatter.output.value" @click="download">Download</BaseButton>
        </template>
        <CodeEditor
          :model-value="formatter.output.value"
          label="Formatted JSON output"
          placeholder="Formatted result appears here"
          readonly
        />
      </EditorPane>
    </div>

    <StatusBar
      :validation="formatter.validation.value"
      :bytes="formatter.inputBytes.value"
      :lines="formatter.inputLines.value"
      :notice="formatter.notice.value"
    />
  </div>
</template>
