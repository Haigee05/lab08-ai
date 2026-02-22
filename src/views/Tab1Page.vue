<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Lab08: Gemini Vision</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <input ref="fileEl" type="file" accept="image/*" hidden @change="onFileChange" />

      <ion-grid>
        <ion-row>
          <ion-col size="6">
            <ion-button expand="block" color="secondary" @click="fileEl?.click()">เลือกไฟล์ภาพ</ion-button>
          </ion-col>
          <ion-col size="6">
            <ion-button expand="block" color="tertiary" @click="onTakePhoto">ถ่ายภาพ</ion-button>
          </ion-col>
        </ion-row>
      </ion-grid>

      <div v-if="previewUrl" class="image-preview">
        <ion-img :src="previewUrl" />
      </div>

      <ion-button class="ion-margin-top" expand="block" :disabled="!img || loading" @click="onAnalyze">
        วิเคราะห์ภาพด้วย AI
      </ion-button>

      <div v-if="loading" class="loading-container">
        <ion-spinner name="crescent"></ion-spinner>
        <p>AI กำลังวิเคราะห์ภาพ...</p>
      </div>

      <ion-card v-if="result && !loading">
        <ion-card-header>
          <ion-card-title>ผลการวิเคราะห์</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <p><strong>คำบรรยาย:</strong> {{ result.caption }}</p>
          
          <div class="ion-margin-top">
            <strong>แท็ก:</strong><br>
            <ion-chip v-for="tag in result.tags" :key="tag" color="primary">
              <ion-label>{{ tag }}</ion-label>
            </ion-chip>
          </div>

          <div class="ion-margin-top" v-if="result.objects && result.objects.length > 0">
            <strong>วัตถุที่พบ:</strong>
            <ul>
              <li v-for="obj in result.objects" :key="obj.name">
                {{ obj.name }} <span v-if="obj.confidence">(ความมั่นใจ: {{ (obj.confidence * 100).toFixed(0) }}%)</span>
              </li>
            </ul>
          </div>
          
          <ion-note v-if="result.safety?.isSensitive" color="danger" class="ion-margin-top">
            ภาพนี้อาจมีเนื้อหาอ่อนไหว: {{ result.safety.notes }}
          </ion-note>
        </ion-card-content>
      </ion-card>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  IonButton, IonContent, IonHeader, IonImg, IonPage, IonSpinner, IonTitle, IonToolbar,
  IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonChip, IonLabel, IonNote
} from "@ionic/vue";
import { PhotoService } from "../core/photo.service";
import { GeminiVisionService } from "../core/gemini.service";
import type { Base64Image, ImageAnalysisResult } from "../core/ai.interface";

const fileEl = ref<HTMLInputElement | null>(null);
const img = ref<Base64Image | null>(null);
const previewUrl = ref("");
const result = ref<ImageAnalysisResult | null>(null);
const loading = ref(false);

async function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  img.value = await PhotoService.fromFile(file);
  previewUrl.value = URL.createObjectURL(file);
  result.value = null;
}

async function onTakePhoto() {
  loading.value = true;
  try {
    const b64 = await PhotoService.fromCamera();
    img.value = b64;
    previewUrl.value = `data:${b64.mimeType};base64,${b64.base64}`;
    result.value = null;
  } finally {
    loading.value = false;
  }
}

async function onAnalyze() {
  if (!img.value) return;
  loading.value = true;
  try {
    result.value = await GeminiVisionService.analyze(img.value);
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.image-preview {
  margin-top: 16px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
.loading-container {
  text-align: center;
  margin-top: 20px;
}
</style>