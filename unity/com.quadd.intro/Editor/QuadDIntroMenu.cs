using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace QuadD.Editor
{
    public static class QuadDIntroMenu
    {
        [MenuItem("Tools/Quad D/Create Intro Scene")]
        public static void CreateIntroScene()
        {
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;
            const string folder = "Assets/QuadD/Scenes";
            Directory.CreateDirectory(folder);
            AssetDatabase.Refresh();
            Scene scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
            GameObject cameraObject = new GameObject("Quad D Intro", typeof(Camera), typeof(AudioListener));
            cameraObject.tag = "MainCamera";
            cameraObject.AddComponent<QuadDIntro>();
            string target = AssetDatabase.GenerateUniqueAssetPath(folder + "/QuadDIntro.unity");
            EditorSceneManager.SaveScene(scene, target);
            Selection.activeGameObject = cameraObject;
            EditorGUIUtility.PingObject(AssetDatabase.LoadAssetAtPath<SceneAsset>(target));
            Debug.Log("Quad D intro scene created: " + target + ". Add it before your game scene in Build Settings / Build Profiles.");
        }
    }
}
