using System.Collections;
using UnityEngine;
using UnityEngine.Events;
using UnityEngine.SceneManagement;
using UnityEngine.Video;

namespace QuadD
{
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Camera), typeof(VideoPlayer), typeof(AudioSource))]
    public sealed class QuadDIntro : MonoBehaviour
    {
        [Tooltip("Empty: load the next scene in Build Settings. Set a scene name to override.")]
        [SerializeField] private string nextSceneName = "";
        [SerializeField] private bool mute = false;
        [SerializeField, Range(0f, 1f)] private float volume = 0.65f;
        [Tooltip("Bounded wait prevents a failed decoder from blocking the game.")]
        [SerializeField, Min(1f)] private float prepareTimeoutSeconds = 8f;
        [SerializeField] private UnityEvent onCompleted = new UnityEvent();

        private VideoPlayer player;
        private bool completed;
        private double playbackDeadline;

        public string NextSceneName { get => nextSceneName; set => nextSceneName = value; }
        public bool Mute { get => mute; set => mute = value; }
        public UnityEvent OnCompleted => onCompleted;

        private IEnumerator Start()
        {
            Camera camera = GetComponent<Camera>();
            camera.clearFlags = CameraClearFlags.SolidColor;
            camera.backgroundColor = new Color32(16, 21, 28, 255);
            camera.cullingMask = 0;

            AudioSource audioSource = GetComponent<AudioSource>();
            audioSource.playOnAwake = false;
            audioSource.spatialBlend = 0f;
            audioSource.volume = volume;
            audioSource.mute = mute;

            player = GetComponent<VideoPlayer>();
            player.playOnAwake = false;
            player.isLooping = false;
            player.waitForFirstFrame = true;
            player.skipOnDrop = true;
            player.renderMode = VideoRenderMode.CameraNearPlane;
            player.targetCamera = camera;
            player.aspectRatio = VideoAspectRatio.FitInside;
            player.audioOutputMode = VideoAudioOutputMode.AudioSource;
            player.SetTargetAudioSource(0, audioSource);
            player.source = VideoSource.VideoClip;
            player.clip = Resources.Load<VideoClip>("QuadD/QuadDIntro");
            player.loopPointReached += HandleFinished;
            player.errorReceived += HandleError;

            if (player.clip == null)
            {
                Debug.LogWarning("Quad D intro video is missing; continuing to the game.", this);
                Finish();
                yield break;
            }

            player.Prepare();
            double prepareDeadline = Time.realtimeSinceStartupAsDouble + prepareTimeoutSeconds;
            while (!completed && !player.isPrepared && Time.realtimeSinceStartupAsDouble < prepareDeadline)
                yield return null;

            if (completed) yield break;
            if (!player.isPrepared)
            {
                Debug.LogWarning("Quad D intro preparation timed out; continuing to the game.", this);
                Finish();
                yield break;
            }

            playbackDeadline = Time.realtimeSinceStartupAsDouble + player.clip.length + 3d;
            player.Play();
            while (!completed && Time.realtimeSinceStartupAsDouble < playbackDeadline)
                yield return null;
            if (!completed) Finish();
        }

        // May be connected to a game's own input action or a skip button.
        public void Skip() => Finish();

        private void HandleFinished(VideoPlayer source) => Finish();

        private void HandleError(VideoPlayer source, string message)
        {
            Debug.LogWarning("Quad D intro decoder error: " + message, this);
            Finish();
        }

        private void Finish()
        {
            if (completed) return;
            completed = true;
            if (player != null) player.Stop();

            int index = SceneManager.GetActiveScene().buildIndex + 1;
            bool named = !string.IsNullOrWhiteSpace(nextSceneName);
            bool valid = named
                ? Application.CanStreamedLevelBeLoaded(nextSceneName)
                : SceneManager.GetActiveScene().buildIndex >= 0 && index < SceneManager.sceneCountInBuildSettings;

            if (named && !valid)
                Debug.LogWarning("Quad D next scene is missing from Build Settings: " + nextSceneName, this);

            onCompleted.Invoke();
            if (!valid) return; // Preview scene: remain here, without reloading the intro.
            if (named) SceneManager.LoadSceneAsync(nextSceneName);
            else SceneManager.LoadSceneAsync(index);
        }

        private void OnDestroy()
        {
            if (player == null) return;
            player.loopPointReached -= HandleFinished;
            player.errorReceived -= HandleError;
        }
    }
}
