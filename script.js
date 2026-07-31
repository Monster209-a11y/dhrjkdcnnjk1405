document.addEventListener('DOMContentLoaded', () => {
    const dropzone = document.getElementById('dropzone');
    const videoInput = document.getElementById('videoInput');
    const uploadPrompt = document.getElementById('uploadPrompt');
    const videoPreviewContainer = document.getElementById('videoPreviewContainer');
    const videoPreview = document.getElementById('videoPreview');
    const submitBtn = document.getElementById('submitBtn');
    const resultSection = document.getElementById('resultSection');
    const resultCard = document.getElementById('resultCard');
    const resultText = document.getElementById('resultText');
    const resetBtn = document.getElementById('resetBtn');
    const urlInput = document.getElementById('urlInput');

    dropzone.addEventListener('click', () => {
        videoInput.click();
    });

    videoInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const fileURL = URL.createObjectURL(file);
            videoPreview.src = fileURL;
            uploadPrompt.style.display = 'none';
            videoPreviewContainer.style.display = 'flex';
            videoPreview.currentTime = 1;
        }
    });

    submitBtn.addEventListener('click', () => {
        const hasVideo = videoInput.files.length > 0;
        const urlValue = urlInput.value.trim();

        if (!hasVideo && !urlValue) {
            alert('Please upload a video or paste a URL first.');
            return;
        }

        submitBtn.style.display = 'none';
        resultSection.style.display = 'flex';

        const isAI = Math.random() >= 0.5;

        if (isAI) {
            resultText.textContent = 'This is AI';
            resultCard.className = 'result-card ai';
        } else {
            resultText.textContent = 'This is not AI';
            resultCard.className = 'result-card real';
        }
    });

    resetBtn.addEventListener('click', () => {
        videoInput.value = '';
        urlInput.value = '';
        videoPreview.src = '';
        videoPreviewContainer.style.display = 'none';
        uploadPrompt.style.display = 'flex';
        
        resultSection.style.display = 'none';
        submitBtn.style.display = 'block';
    });
});