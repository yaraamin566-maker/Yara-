export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          من نحن
        </h1>

        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            مرحباً بكم في <span className="font-bold text-amber-700">متجر الشنط</span>، 
            وجهتكم الأولى للحصول على أفضل وأجود أنواع الحقائب والشنط في المملكة العربية السعودية.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            نحن نفخر بتقديم مجموعة واسعة ومتنوعة من الحقائب التي تناسب جميع الأذواق والاحتياجات، 
            من حقائب اليد الأنيقة إلى حقائب السفر العملية، ومن حقائب الظهر العصرية إلى الحقائب المسائية الفاخرة.
          </p>

          <div className="bg-amber-50 border-r-4 border-amber-700 p-6 my-8">
            <h2 className="text-2xl font-bold text-amber-800 mb-4">رؤيتنا</h2>
            <p className="text-gray-700">
              أن نكون الخيار الأول للعملاء في المنطقة عندما يتعلق الأمر بالحقائب والشنط عالية الجودة، 
              من خلال تقديم منتجات أصلية وخدمة عملاء متميزة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-2">جودة عالية</h3>
              <p className="text-gray-600">
                نختار منتجاتنا بعناية فائقة لضمان أعلى مستويات الجودة
              </p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">أسعار منافسة</h3>
              <p className="text-gray-600">
                نقدم أفضل الأسعار مع الحفاظ على جودة المنتجات
              </p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">خدمة متميزة</h3>
              <p className="text-gray-600">
                فريق خدمة العملاء لدينا جاهز دائماً لمساعدتك
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed">
            نحن نؤمن بأن الحقيبة المناسبة ليست مجرد إكسسوار، بل هي رفيق يومي يعكس شخصيتك وأسلوبك. 
            لذلك، نحرص على توفير تشكيلة متنوعة تلبي جميع الأذواق والمناسبات.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            شكراً لثقتكم بنا، ونتطلع دائماً لخدمتكم وتقديم أفضل تجربة تسوق ممكنة.
          </p>
        </div>
      </div>
    </div>
  );
}
